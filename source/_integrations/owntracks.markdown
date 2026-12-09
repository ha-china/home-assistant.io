---
description: 关于如何在 Home Assistant 中使用 OwnTracks 追踪设备的说明。
ha_release: 0.7.4
ha_domain: owntracks
---

[OwnTracks](https://owntracks.org/) 是一款适用于 iOS 和 Android 的免费开源应用，可让您追踪自己的位置并将其直接发送到 Home Assistant。OwnTracks 可以通过 **{% my integrations title="Settings > Devices & services" %}** 进行设置。

默认情况下，该集成通过 HTTP 监听来自 OwnTracks 的传入消息。如果 Home Assistant 配置为使用 MQTT，则会改为监听 MQTT 消息。当通过 HTTP 提交位置时，Home Assistant 会返回所有[人员（Person）](/home-assistant/integrations/person/)的最后已知位置。这些位置将显示在 OwnTracks 应用中。

## 配置

1. 要在 Home Assistant 中设置 OwnTracks，请前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 添加 **OwnTracks** 集成。
   - 这将为您提供 **Webhook** URL 以及在移动设备配置（见下文）期间使用的**加密密钥**。

### 配置应用 - Android

1. 安装适用于 Android 的 [OwnTracks](https://play.google.com/store/apps/details?id=org.owntracks.android) 应用。
   - 如果您需要不带 Google Play Services 的 OwnTracks 版本，"OSS" 版本可在[这里](https://github.com/owntracks/android/releases)获取。

2. 在应用中，打开侧边栏并选择 **Preferences**，然后选择 **Connection**。
3. 更改以下设置：

   - **Mode**：HTTP
   - **Host**：`<URL given to you when setting up the integration>`
   - **Identification**：
     - **Username**：`<Username>`：您可以为 OwnTracks 随意起一个。
     - **Password**：可以留空。
     - **Device ID**：`<Device name>`：能帮您记住是哪台设备用于 OwnTracks 的名称。
     - **Tracker ID**：`<xx>` 两个字符的追踪器 ID。（可以留空）

4. 您的追踪设备在 Home Assistant 中将显示为 `<Username>_<Device name>`。如果您输入了 Tracker ID，则 `tid` 属性将被设置为该 ID。

### 配置应用 - iOS

1. [安装适用于 iOS 的 OwnTracks 应用。](https://apps.apple.com/app/id692424691)
2. 在 OwnTracks 应用中，点击左上角的 (i) 并选择 **Settings**。
3. 更改以下设置：

   - **Mode**：HTTP
   - **URL**：`<URL given to you when setting up the integration>`
   - 开启身份验证
   - **User ID**：`<Your name>`。您可以为 OwnTracks 随意起一个。

## 设备追踪器状态属性

当 Home Assistant 收到来自 OwnTracks 的位置更新时，设备追踪器实体将包含以下状态属性。

{% details "Example state attributes" %}

```yaml
source_type: gps
latitude: 12.345678
longitude: 12.345678
gps_accuracy: 60
battery_level: 92
tid: ab
velocity: 0
course: 248
update_timestamp: "2026-03-09T12:18:40+00:00"
```

{% enddetails %}

`update_timestamp` 属性来自 OwnTracks 的 `tst` 字段，表示设备报告的原始更新时间。它仅在位置消息包含 `tst 值时才会出现，而标准位置消息总是包含该值。

## 高级配置

OwnTracks 允许用户通过在 {% term "`configuration.yaml`" %} 中添加一个部分来设置高级配置。

```yaml
# Example configuration.yaml entry
owntracks:
```

{% configuration %}
max_gps_accuracy:
  description: 有时 OwnTracks 报告的 GPS 位置精度可能非常低（几公里）。这可能会在您的 Home Assistant 安装中触发错误的进入区域判定。使用此参数可以过滤这些 GPS 报告。该数字必须以米为单位。例如，如果设置为 200，则只有精度在 200 米以内的 GPS 报告才会被采纳。
  required: false
  type: integer
waypoints:
  description: "OwnTracks 用户可以定义[路径点（waypoint）](https://owntracks.org/booklet/features/waypoints/)（也称为区域），其概念与 Home Assistant 的地理位置区域（zone）类似。如果此配置变量为 `true`，则列在 `waypoint_whitelist` 中的 OwnTracks 用户可以从设备导出路径点。Home Assistant 会将这些路径点导入为区域定义。"
  required: false
  default: true
  type: boolean
waypoint_whitelist:
  description: "允许将其路径点从 OwnTracks 导出到 Home Assistant 的用户名列表（如 [OwnTracks](/home-assistant/integrations/owntracks) 中定义的那样）。即基础主题名称中的 `username` 部分（例如 owntracks/username/iPhone）。"
  required: false
  default: All users who are connected to Home Assistant via OwnTracks.
  type: list
secret:
  description: "[载荷加密密钥](https://owntracks.org/booklet/features/encrypt/)。在与不受信任的第三方服务器或公共服务器（任何人都可以订阅任何主题）通信时使用。默认情况下，载荷被假定为未加密（尽管 Home Assistant 与服务器之间的通信可能仍是加密的）。此功能需要存在 `libsodium` 库。"
  required: false
  type: string
mqtt_topic:
  description: 在您的 MQTT 实例上订阅 OwnTracks 更新的主题。
  required: false
  default: owntracks/#
  type: string
events_only:
  description: Home Assistant 将忽略所有位置更新，仅依赖进入/离开地理围栏事件。
  required: false
  type: boolean
  default: false
region_mapping:
  description: "用于将 OwnTracks 应用中配置的区域名称重新映射到 Home Assistant 地理位置区域的字典。如果您有多个住所或多个 Home Assistant 实例，并希望将不同的标签映射到 'home'，可以使用此选项。`key: value` 将 OwnTracks 区域 `key` 映射到 Home Assistant 地理位置区域 `value`。"
  required: false
  type: list
{% endconfiguration %}

`owntracks` 平台的完整示例配置如下所示：

```yaml
# Example configuration.yaml entry
owntracks:
  max_gps_accuracy: 200
  waypoints: true
  mqtt_topic: "owntracks/#"
  events_only: true
  waypoint_whitelist:
    - jon
    - ram
  region_mapping:
    cabin: home
    office: work
```

## 使用 OwnTracks 区域

OwnTracks 可以追踪区域，并向 Home Assistant 发送进入和离开区域的信息。为此，请在 OwnTracks 应用中设置一个区域。请确保在 Home Assistant 的地理位置区域（Zone）中使用相同的区域名称。在添加区域的坐标时，请注意 OwnTracks 中 **Radius** 使用的单位是*米*。更多信息请参阅 [OwnTracks 文档](https://owntracks.org/booklet/guide/waypoints/)。

Home Assistant 使用进入和离开消息来设置您的区域位置。当您进入时，您的位置将被设置为区域的中心。当您在区域内时，来自 OwnTracks 的位置更新将被忽略。

当您离开一个区域时，Home Assistant 将重新开始使用位置更新来追踪您。为确保 Home Assistant 正确判断离开区域（它根据您的 GPS 坐标计算），您可能需要将 Home Assistant 中的区域半径设置为略小于 OwnTracks 区域的半径。

## 使用 OwnTracks 区域 - 使用 iBeacons 强制 OwnTracks 更新

{% note %}
OwnTracks v2.0.0 移除了对 Android 上 iBeacons 的支持。
{% endnote %}

当以通常的*显著变化模式*运行时（这种模式对手机电池比较友好），OwnTracks 有时无法在您到达某个区域时尽快更新您的位置。如果您想在到家时触发自动化，这可能会很烦人。您可以使用 iBeacons 来改善这种情况。

iBeacons 是发送"我在这里"消息的简单蓝牙设备。iOS 和部分 Android 设备支持它们。OwnTracks 在[这里](https://owntracks.org/booklet/guide/beacons/)有更多说明。

当您进入一个 iBeacon 区域时，OwnTracks 会如上所述向 Home Assistant 发送 `region enter` 消息。因此，如果您想在到家时触发一个事件，可以在前门外放置一个 iBeacon。如果您设置了一个名为 `home` 的 OwnTracks iBeacon 区域，那么靠近信标就会触发对 Home Assistant 的更新，将您的区域设置为 `home`。

当您离开一个 iBeacon 区域时，Home Assistant 将切换回使用 GPS 来确定您的位置。根据您的区域大小和 GPS 位置的精度，这可能会改变您的 Home Assistant 地理位置区域。

有时 OwnTracks 会与 iBeacon 失去连接几秒钟。如果您的信标名称以 `-` 开头，OwnTracks 在判定已离开信标区域之前会等待更长时间。Home Assistant 在将 OwnTracks 区域与地理位置区域匹配时会忽略 `-`。因此，如果您将 OwnTracks 区域命名为 `-home`，Home Assistant 会将其识别为 `home`，但您的 iBeacon 连接会更稳定。

## 使用 OwnTracks iBeacons 追踪设备

iBeacons 不需要是固定的。您可以把一个放在钥匙圈上，或放在车里。

当您的手机看到一个它已知的移动 iBeacon 时，它会告诉 Home Assistant 该 iBeacon 的位置。如果您在连接到 iBeacon 时手机发生移动，Home Assistant 将更新该 iBeacon 的位置。但当您的手机失去连接时，Home Assistant 将停止更新该 iBeacon 的位置。

要在 Home Assistant 中使用移动 iBeacons，您只需设置一个与您的地理位置区域名称不匹配的区域。如果 Home Assistant 看到一个与地理位置区域名称不匹配的 iBeacon 区域的进入事件（比如 `keys`），它将开始追踪它，将该设备称为 `device_tracker.beacon_keys`）。

这使您可以为无法自行追踪的设备编写区域自动化（例如*当我离开家而我的钥匙还在家里时提醒我*）。另一个例子是*当我的车到家时打开大门*。

## 同时使用移动和固定 iBeacons

您可以同时使用这两种类型的 iBeacons，因此如果您有一个地理位置区域 `drive`，其 iBeacon 区域名为 `-drive`，而您带着一个名为 `-car` 的移动 iBeacon 到家，那么 `device_tracker.beacon_car` 将被设置为 `drive` 状态。

## 将 OwnTracks 路径点导入为地理位置区域

默认情况下，任何连接到 Home Assistant 的 OwnTracks 用户都可以导出其路径点定义（通过 *Export - Export to Endpoint* 菜单项），然后这些定义将被转换为 Home Assistant 中的区域定义。这些区域将被命名为 `<user>-<device> - <region name>:<region uuid>`。此功能可以通过两种方式控制：

1. 配置变量 `waypoints` 可以设置为 `false`，这将为所有用户禁用路径点导入。
2. 配置变量 `waypoint_whitelist` 可以包含允许导入路径点的用户列表。
