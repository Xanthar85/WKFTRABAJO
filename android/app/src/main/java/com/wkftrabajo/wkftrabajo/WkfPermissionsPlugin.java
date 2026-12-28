package com.wkftrabajo.wkftrabajo;

import android.Manifest;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;

import androidx.core.content.ContextCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import java.util.Locale;

@CapacitorPlugin(
    name = "WkfPermissions",
    permissions = {
        @Permission(
            alias = "location",
            strings = {
                Manifest.permission.ACCESS_COARSE_LOCATION,
                Manifest.permission.ACCESS_FINE_LOCATION
            }
        ),
        @Permission(
            alias = "backgroundLocation",
            strings = {
                Manifest.permission.ACCESS_BACKGROUND_LOCATION
            }
        ),
        @Permission(
            alias = "notifications",
            strings = {
                Manifest.permission.POST_NOTIFICATIONS
            }
        )
    }
)
public class WkfPermissionsPlugin extends Plugin {

    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        JSObject data = new JSObject();
        data.put("isActive", true);
        notifyListeners("appStateChange", data);
    }

    @Override
    protected void handleOnPause() {
        super.handleOnPause();
        JSObject data = new JSObject();
        data.put("isActive", false);
        notifyListeners("appStateChange", data);
    }

    @PluginMethod
    public void getStatus(PluginCall call) {
        call.resolve(buildStatus());
    }

    @PluginMethod
    public void requestFineAndNotifications(PluginCall call) {
        if (!hasFineLocation()) {
            requestPermissionForAlias("location", call, "fineLocationCallback");
            return;
        }
        if (needsNotificationPermission() && !hasNotifications()) {
            requestPermissionForAlias("notifications", call, "notificationsCallback");
            return;
        }
        call.resolve(buildStatus());
    }

    @PermissionCallback
    private void fineLocationCallback(PluginCall call) {
        if (hasFineLocation() && needsNotificationPermission() && !hasNotifications()) {
            requestPermissionForAlias("notifications", call, "notificationsCallback");
            return;
        }
        call.resolve(buildStatus());
    }

    @PluginMethod
    public void requestNotifications(PluginCall call) {
        if (!needsNotificationPermission() || hasNotifications()) {
            call.resolve(buildStatus());
            return;
        }
        requestPermissionForAlias("notifications", call, "notificationsCallback");
    }

    @PermissionCallback
    private void notificationsCallback(PluginCall call) {
        call.resolve(buildStatus());
    }

    @PluginMethod
    public void requestBackgroundLocation(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            JSObject status = buildStatus();
            status.put("openedSettings", false);
            call.resolve(status);
            return;
        }
        if (!hasFineLocation()) {
            JSObject status = buildStatus();
            status.put("openedSettings", false);
            status.put("needsFineLocation", true);
            call.resolve(status);
            return;
        }
        if (hasBackgroundLocation()) {
            JSObject status = buildStatus();
            status.put("openedSettings", false);
            call.resolve(status);
            return;
        }
        try {
            requestPermissionForAlias("backgroundLocation", call, "backgroundLocationCallback");
        } catch (Exception e) {
            openAppSettingsInternal();
            JSObject status = buildStatus();
            status.put("openedSettings", true);
            call.resolve(status);
        }
    }

    @PermissionCallback
    private void backgroundLocationCallback(PluginCall call) {
        JSObject status = buildStatus();
        status.put("openedSettings", false);
        call.resolve(status);
    }

    @PluginMethod
    public void requestIgnoreBatteryOptimization(PluginCall call) {
        Context context = getContext();
        String pkg = context.getPackageName();
        boolean launched = false;

        try {
            Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
            intent.setData(Uri.parse("package:" + pkg));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(intent);
            launched = true;
        } catch (Exception ignored) {
            // Fallback a lista general de optimización de batería
        }

        if (!launched) {
            try {
                Intent listIntent = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                listIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(listIntent);
                launched = true;
            } catch (Exception ignored) {
                // Fallback a detalles de la aplicación
            }
        }

        if (!launched) {
            openAppSettingsInternal();
        }

        JSObject res = buildStatus();
        res.put("openedSettings", true);
        call.resolve(res);
    }

    @PluginMethod
    public void openLocationSystemSettings(PluginCall call) {
        boolean launched = false;
        try {
            Intent intent = new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            launched = true;
        } catch (Exception ignored) {
            openAppSettingsInternal();
        }
        JSObject res = new JSObject();
        res.put("opened", launched);
        call.resolve(res);
    }

    @PluginMethod
    public void openAppSettings(PluginCall call) {
        openAppSettingsInternal();
        JSObject res = new JSObject();
        res.put("opened", true);
        call.resolve(res);
    }

    @PluginMethod
    public void openOemBatterySettings(PluginCall call) {
        String manufacturer = getManufacturerNormalized();
        String pkg = getContext().getPackageName();
        boolean openedOem = false;

        if (manufacturer.contains("xiaomi") || manufacturer.contains("redmi") || manufacturer.contains("poco")) {
            openedOem = tryStartFirst(new Intent[] {
                componentIntent("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"),
                componentIntent("com.miui.powerkeeper", "com.miui.powerkeeper.ui.HiddenAppsConfigActivity")
                    .putExtra("package_name", pkg)
                    .putExtra("package_label", getAppLabel())
            });
        } else if (manufacturer.contains("huawei") || manufacturer.contains("honor")) {
            openedOem = tryStartFirst(new Intent[] {
                componentIntent("com.huawei.systemmanager", "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity"),
                componentIntent("com.huawei.systemmanager", "com.huawei.systemmanager.optimize.process.ProtectActivity"),
                componentIntent("com.huawei.systemmanager", "com.huawei.systemmanager.appcontrol.activity.StartupAppControlActivity")
            });
        } else if (manufacturer.contains("oppo") || manufacturer.contains("realme") || manufacturer.contains("oneplus")) {
            openedOem = tryStartFirst(new Intent[] {
                componentIntent("com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity"),
                componentIntent("com.coloros.safecenter", "com.coloros.safecenter.startupapp.StartupAppListActivity"),
                componentIntent("com.oplus.battery", "com.oplus.powermanager.fuelgaue.PowerUsageModelActivity"),
                componentIntent("com.oneplus.security", "com.oneplus.security.chainlaunch.view.ChainLaunchAppListActivity")
            });
        } else if (manufacturer.contains("samsung")) {
            openedOem = tryStartFirst(new Intent[] {
                componentIntent("com.samsung.android.lool", "com.samsung.android.sm.battery.ui.BatteryActivity"),
                componentIntent("com.samsung.android.sm", "com.samsung.android.sm.battery.ui.BatteryActivity"),
                componentIntent("com.samsung.android.lool", "com.samsung.android.sm.ui.battery.BatteryActivity")
            });
        } else if (manufacturer.contains("vivo")) {
            openedOem = tryStartFirst(new Intent[] {
                componentIntent("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.AddWhiteListActivity"),
                componentIntent("com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity")
            });
        }

        if (!openedOem) {
            openAppSettingsInternal();
        }

        JSObject res = new JSObject();
        res.put("openedOem", openedOem);
        res.put("manufacturer", manufacturer);
        call.resolve(res);
    }

    private JSObject buildStatus() {
        JSObject obj = new JSObject();
        obj.put("fineLocation", hasFineLocation());
        obj.put("backgroundLocation", hasBackgroundLocation());
        obj.put("notifications", !needsNotificationPermission() || hasNotifications());
        obj.put("ignoringBatteryOptimizations", isIgnoringBatteryOptimizations());
        obj.put("locationEnabled", isLocationEnabled());
        obj.put("manufacturer", getManufacturerNormalized());
        obj.put("model", Build.MODEL != null ? Build.MODEL : "");
        obj.put("sdkInt", Build.VERSION.SDK_INT);
        return obj;
    }

    private boolean hasFineLocation() {
        return ContextCompat.checkSelfPermission(
            getContext(),
            Manifest.permission.ACCESS_FINE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasBackgroundLocation() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            return hasFineLocation();
        }
        return ContextCompat.checkSelfPermission(
            getContext(),
            Manifest.permission.ACCESS_BACKGROUND_LOCATION
        ) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean needsNotificationPermission() {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU;
    }

    private boolean hasNotifications() {
        if (!needsNotificationPermission()) {
            return true;
        }
        return ContextCompat.checkSelfPermission(
            getContext(),
            Manifest.permission.POST_NOTIFICATIONS
        ) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean isIgnoringBatteryOptimizations() {
        try {
            PowerManager pm = (PowerManager) getContext().getSystemService(Context.POWER_SERVICE);
            return pm != null && pm.isIgnoringBatteryOptimizations(getContext().getPackageName());
        } catch (Exception e) {
            return false;
        }
    }

    private boolean isLocationEnabled() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                LocationManager lm = (LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
                return lm != null && lm.isLocationEnabled();
            }
            int mode = Settings.Secure.getInt(
                getContext().getContentResolver(),
                Settings.Secure.LOCATION_MODE,
                Settings.Secure.LOCATION_MODE_OFF
            );
            return mode != Settings.Secure.LOCATION_MODE_OFF;
        } catch (Exception e) {
            return false;
        }
    }

    private void openAppSettingsInternal() {
        try {
            Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            Uri uri = Uri.fromParts("package", getContext().getPackageName(), null);
            intent.setData(uri);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
        } catch (Exception ignored) {
            // No bloquear la app si ningún intent está disponible
        }
    }

    private Intent componentIntent(String pkg, String cls) {
        Intent intent = new Intent();
        intent.setComponent(new ComponentName(pkg, cls));
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return intent;
    }

    private boolean tryStartFirst(Intent[] intents) {
        PackageManager pm = getContext().getPackageManager();
        for (Intent intent : intents) {
            try {
                if (intent.resolveActivity(pm) != null) {
                    getContext().startActivity(intent);
                    return true;
                }
            } catch (Exception ignored) {
                // Probar siguiente candidato del fabricante
            }
        }
        return false;
    }

    private String getManufacturerNormalized() {
        return Build.MANUFACTURER != null
            ? Build.MANUFACTURER.trim().toLowerCase(Locale.ROOT)
            : "";
    }

    private String getAppLabel() {
        try {
            Context ctx = getContext();
            return ctx.getApplicationInfo().loadLabel(ctx.getPackageManager()).toString();
        } catch (Exception e) {
            return "WKF";
        }
    }
}
