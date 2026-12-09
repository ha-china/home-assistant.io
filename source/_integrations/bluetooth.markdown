---
description: 发现、连接并监控蓝牙设备。
ha_release: 2022.8
ha_domain: bluetooth
related:
  - docs: /connectivity/bluetooth/
    title: 关于蓝牙
  - docs: /docs/configuration/
    title: 配置文件
  - docs: /integrations/default_config/
    title: 默认配置
---

**Bluetooth** {% term integration %}（集成）支持低功耗蓝牙（Bluetooth Low Energy）设备。不支持经典蓝牙（Bluetooth Classic）设备。在附近发现的兼容设备会显示在 {% my integrations title="**设置** > **设备与服务**" %} 中。

本页面介绍 **Bluetooth** 集成。要了解更多关于蓝牙的信息，请参阅 [蓝牙](/home-assistant/connectivity/bluetooth/)。

{% include integrations/config_flow.md %}

## 配置

虽然此集成是 [`default_config:`](/home-assistant/integrations/default_config/) 的一部分，用于自动发现蓝牙适配器，但只有通过配置流程进行设置，或手动将其添加到您的 {% term "`configuration.yaml`" %} 文件中，它才会被启用。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
bluetooth:
```

## Linux 系统的要求

要在 Linux 系统上使蓝牙正常工作：

- [D-Bus](https://en.wikipedia.org/wiki/D-Bus) 套接字必须可供 Home Assistant 访问。
- 蓝牙适配器必须可供 D-Bus 访问，并且运行 [BlueZ](http://www.bluez.org/) >= 5.43。强烈建议使用 BlueZ >= 5.63，因为据报告较旧版本不可靠。
- D-Bus 实现应使用 [dbus-broker](https://github.com/bus1/dbus-broker)。
- 主机系统应运行 Linux 内核 5.15.62 或更高版本。

### 不同安装方式的额外要求

- Home Assistant Operating System：升级到 Home Assistant OS 9.0 或更高版本。所有蓝牙要求都会自动配置。
- Home Assistant Container：主机系统必须运行 BlueZ，并且 D-Bus 套接字必须可供容器**内部**的 Home Assistant 访问。需要进行额外配置（见下文）。

### Container 的额外细节

{% note %}
只有 Home Assistant Container 安装才需要这些配置步骤。Home Assistant Operating System 会自动处理所有蓝牙配置。要检查您的安装类型，请前往 {% my info title="**设置** > **关于**" %} 并查看**安装方式**。
{% endnote %}

{% details "Container 的蓝牙配置" %}

Home Assistant Container 需要特定的配置才能访问蓝牙适配器。

**所需的能力（capabilities）：**

在容器配置中添加以下 Linux 能力，以启用完整的蓝牙管理：

**Docker Compose：**

```yaml
cap_add:
  - NET_ADMIN
  - NET_RAW
volumes:
  - /run/dbus:/run/dbus:ro
```

**Docker run：**

```bash
docker run --cap-add=NET_ADMIN --cap-add=NET_RAW -v /run/dbus:/run/dbus:ro ...
```

The container must run as root on the host. In a rootless container, these capabilities don't take effect, and Bluetooth runs in degraded mode. The documentation does not support rootless containers.

**D-Bus socket:**

在大多数系统上，D-Bus 套接字位于 `/run/dbus`。您需要将该套接字提供给容器，以便 Home Assistant 连接到 D-Bus 并访问蓝牙适配器。如果主机系统上的 D-Bus 套接字位于 `/var/run/dbus`，请改用 `-v /var/run/dbus:/run/dbus:ro`。

**缺少这些能力时会发生什么：**

如果缺少 `NET_ADMIN` 和 `NET_RAW` 能力：

- 您的蓝牙将以功能受限的降级模式运行
- 自动适配器恢复不可用——当适配器停止响应时无法重置
- 连接参数和管理 API 命令将失败
- 原始广播数据将缺失，导致设备更新不可靠
- 日志中会出现错误："Missing required permissions for Bluetooth management"

{% enddetails %}

{% details "从 dbus-daemon 切换到 dbus-broker" %}

请按照[说明](https://github.com/bus1/dbus-broker/wiki)切换到 dbus-broker。

{% enddetails %}

{% details "安装 BlueZ" %}

在基于 Debian 的主机系统上，`sudo apt-get -y install bluez` 命令将安装 BlueZ。

{% enddetails %}

## 配置选项

**适配器**页面列出了您的本地蓝牙适配器和您的[蓝牙代理](/home-assistant/connectivity/bluetooth/#bluetooth-proxies)。如果适配器或代理有选项，其旁边会显示 {% icon "mdi:cog-outline" %} 齿轮图标。

1. 在 Home Assistant 中，前往 {% my config_bluetooth title="**设置** > **连接** > **蓝牙**" %}。
2. 选择**适配器**。
3. 在适配器或代理旁边，选择 {% icon "mdi:cog-outline" %} 齿轮图标，然后选择您的选项。
   - 对于本地适配器，这会打开蓝牙选项。在**扫描模式**下，选择**自动**、**主动**或**被动**。有关每种模式的作用，请参阅[扫描模式](/home-assistant/connectivity/bluetooth/#scanning-modes)。
   - 对于蓝牙代理，这会打开提供该代理的集成的选项，例如 [ESPHome](/home-assistant/integrations/esphome/#bluetooth-proxy-scanning-mode) 或 [Shelly](/home-assistant/integrations/shelly/#bluetooth-support)。图标的工具提示会显示该集成的名称，例如**配置 ESPHome 选项**。这些选项与您在设备的集成条目上选择**配置**时获得的选项相同。
     - 对于 ESPHome 代理，您可以在此处更改**蓝牙扫描模式**。对于 Shelly 代理，您可以更改**蓝牙扫描器模式**。
   - 如果代理旁边没有齿轮图标，则表示提供它的集成没有选项，或者其集成条目已被禁用。

## 故障排除

{% details "蓝牙适配器需要额外权限" %}

### 症状："蓝牙适配器需要额外权限"

在 {% my repairs title="**设置** > **系统** > **修复**" %} 下，您会看到一条修复提示，说明您的蓝牙适配器正以降级模式运行，因为您的容器需要额外权限。

#### 描述

Home Assistant 可以使用您的蓝牙适配器，但功能受限。例如，它无法重置停止响应的适配器，并且来自设备的更新可能不太可靠。当 Home Assistant 运行在没有管理蓝牙所需权限的容器中时，就会发生这种情况。

#### 解决方案

1. Go to {% my info title="**Settings** > **About**" %} and check the **Installation method**.
2. If it says **Home Assistant Container** or **Unsupported Third Party Container**, add the required permissions to your container. Follow the steps in [Additional details for Container](#additional-details-for-container), then recreate the container with the new settings. For example, with Docker Compose, run `docker compose up -d`. Restarting the container isn't enough because Docker applies the new permissions only when it creates the container. The permissions only take effect if the container runs as root.
3. If it says **Home Assistant OS** or **Home Assistant Supervised**, you don't need to change any permissions yourself, because they're set up automatically. If you still see the repair, [report the issue](/home-assistant/help/reporting_issues/) and include your [system information](/home-assistant/more-info/system-information/).

{% enddetails %}

有关蓝牙连接的问题（例如连接缓慢或干扰），请参阅[蓝牙连接故障排除](/home-assistant/connectivity/bluetooth/#troubleshooting)。

### 需要独占使用蓝牙适配器的集成

虽然较新的集成可以共享蓝牙适配器，但一些旧版集成需要独占使用适配器。启用此集成可能会导致尚未更新以使用较新方法的集成无法正常工作。

删除此集成的配置条目将释放对适配器的控制，并允许其他集成独占使用蓝牙适配器。如果您已手动将 `bluetooth:` 添加到您的 {% term "`configuration.yaml`" %} 中，则还必须将其删除，以防止配置被重新创建。如果您需要继续使用旧版集成，请考虑在 Linux 系统上添加第二个蓝牙适配器，因为未来会有更多集成迁移到使用蓝牙集成。

## 自动发现的集成

以下集成由蓝牙集成自动发现：

- [Acaia](/home-assistant/integrations/acaia/)
- [Airthings BLE](/home-assistant/integrations/airthings_ble/)
- [Aranet](/home-assistant/integrations/aranet/)
- [BlueMaestro](/home-assistant/integrations/bluemaestro/)
- [BTHome](/home-assistant/integrations/bthome/)
- [Dormakaba dKey](/home-assistant/integrations/dormakaba_dkey/)
- [eQ-3 Bluetooth Smart Thermostats](/home-assistant/integrations/eq3btsmart/)
- [EufyLife](/home-assistant/integrations/eufylife_ble/)
- [Fjäråskupan](/home-assistant/integrations/fjaraskupan/)
- [Gardena Bluetooth](/home-assistant/integrations/gardena_bluetooth/)
- [Govee Bluetooth](/home-assistant/integrations/govee_ble/)
- [HomeKit Device](/home-assistant/integrations/homekit_controller/)
- [Husqvarna Automower BLE](/home-assistant/integrations/husqvarna_automower_ble/)
- [iBeacon Tracker](/home-assistant/integrations/ibeacon/)
- [IKEA Idasen Desk](/home-assistant/integrations/idasen_desk/)
- [Improv via BLE](/home-assistant/integrations/improv_ble/)
- [INKBIRD](/home-assistant/integrations/inkbird/)
- [IronOS](/home-assistant/integrations/iron_os/)
- [Kegtron](/home-assistant/integrations/kegtron/)
- [Keymitt MicroBot Push](/home-assistant/integrations/keymitt_ble/)
- [Kuler Sky](/home-assistant/integrations/kulersky/)
- [La Marzocco](/home-assistant/integrations/lamarzocco/)
- [LD2410 BLE](/home-assistant/integrations/ld2410_ble/)
- [LED BLE](/home-assistant/integrations/led_ble/)
- [Medcom Bluetooth](/home-assistant/integrations/medcom_ble/)
- [Melnor Bluetooth](/home-assistant/integrations/melnor/)
- [Moat](/home-assistant/integrations/moat/)
- [Mopeka](/home-assistant/integrations/mopeka/)
- [Motionblinds Bluetooth](/home-assistant/integrations/motionblinds_ble/)
- [Oral-B](/home-assistant/integrations/oralb/)
- [Probe Plus](/home-assistant/integrations/probe_plus/)
- [Qingping](/home-assistant/integrations/qingping/)
- [RAPT Bluetooth](/home-assistant/integrations/rapt_ble/)
- [Ruuvi BLE](/home-assistant/integrations/ruuvitag_ble/)
- [Sensirion BLE](/home-assistant/integrations/sensirion_ble/)
- [SensorPro](/home-assistant/integrations/sensorpro/)
- [SensorPush](/home-assistant/integrations/sensorpush/)
- [Snooz](/home-assistant/integrations/snooz/)
- [SwitchBot Bluetooth](/home-assistant/integrations/switchbot/)
- [ThermoBeacon](/home-assistant/integrations/thermobeacon/)
- [ThermoPro](/home-assistant/integrations/thermopro/)
- [Tilt Hydrometer BLE](/home-assistant/integrations/tilt_ble/)
- [Xiaomi BLE](/home-assistant/integrations/xiaomi_ble/)
- [Yale Access Bluetooth](/home-assistant/integrations/yalexs_ble/)
