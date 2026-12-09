---
description: 关于如何将 Belkin WeMo 设备集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: wemo
---

**Belkin WeMo** {% term integration %} 是用于将各种 [Belkin WeMo](https://www.belkin.com/products/wemo-smart-home/) 设备与 Home Assistant 集成的主要 {% term integration %}。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器（Belkin WeMo 运动传感器）
- 风扇（Belkin WeMo (Holmes) 智能加湿器）
- 灯（Belkin WeMo LED 灯和智能调光开关）
- 开关（[Belkin WeMo 开关](https://www.belkin.com/products/wemo-smart-home/)，并支持支持 WeMo 的 [Mr. Coffee](https://www.mrcoffee.com/) 智能咖啡机。）

## 配置

{% configuration %}
  discovery:
    description: 将此值设置为 false 将阻止 WeMo 平台和 discovery 平台自动发现 WeMo 设备（静态设备仍会被发现）
    required: false
    type: boolean
    default: true
  static:
    description: 供 WeMo 使用的一个或多个静态 IP 地址
    required: false
    type: list
{% endconfiguration %}

如果省略可选的 `discovery` 配置项或将其设置为 true，或者启用了 `discovery` 集成，则支持的设备将被自动发现。如果 `discovery` 配置项设置为 false，则 `wemo` 集成和 `discovery` 集成的 WeMo 设备自动发现功能都将被禁用。在省略 `discovery` 配置项或将其设置为 true 的情况下加载 `wemo` 集成时，将扫描本地网络以查找 WeMo 设备，即使您没有使用 `discovery` 集成。

```yaml
# Example configuration.yaml entry with automatic discovery enabled (by omitting the discovery configuration item)
wemo:

# Example configuration.yaml entry with automatic discovery enabled (by explicitly setting the discovery configuration item)
wemo:
  discovery: true
```

另外，无法被发现的 WeMo 设备可以通过静态方式进行配置。如果您的 WeMo 设备位于 Home Assistant 所在子网之外的其他子网，或者设备位于可通过 VPN 访问的远程位置，则需要手动配置它们。静态配置的设备可以在启用或不启用自动发现的情况下使用。静态配置示例：

```yaml
# Example configuration.yaml entry with automatic discovery disabled, and 2 statically configured devices
wemo:
  discovery: false
  static:
    - 192.168.1.23
    - 192.168.52.172
```

请注意，如果您使用静态设备条目，可能需要设置路由器（或任何运行 DHCP 服务器的主机）以强制您的 WeMo 设备使用静态 IP 地址。请检查路由器配置中的 DHCP 部分以使用此功能。

如果设备似乎无法工作，而您在仪表盘上只看到“不可用”（unavailable）状态，请检查您的防火墙是否阻止了端口 8989 上的传入请求，因为这是 WeMo 设备发送其更新的端口。

### 设备选项

在 WeMo {% term integration %} 上选择 **Configure**（配置）按钮，将会显示一些可为 WeMo 设备配置的附加选项。

![Device Options](/home-assistant/images/integrations/wemo/device_options.png)

**Subscribe to device local push updates**（订阅设备本地推送更新）：WeMo 设备同时支持 *Local Push*（本地推送）和 *Local Polling*（本地轮询）[IoT 类别](/home-assistant/blog/2016/02/12/classifying-the-internet-of-things/#classifiers)。Home Assistant 默认会订阅来自 WeMo 设备的事件通知，并使用 Local Push IoT 类别。如果 Local Push 不起作用，Home Assistant 将回退使用 Local Polling。已知某些设备与 Local Push 配合不佳。WeMo 设备要求与 Home Assistant 处于同一子网，否则将无法使用 Local Push。对于已知无法与 Local Push 配合的设备，可以禁用 **Subscribe to local push updates**（订阅本地推送更新）选项，以强制仅使用 Local Polling。

禁用 **Subscribe to device local push updates** 有一些缺点：

- 当 **Subscribe to device local push updates** 被禁用时，WeMo 运动检测器在 Home Assistant 中将无法工作。WeMo Maker 设备上的传感器也是如此。没有推送订阅，Home Assistant 将无法感知运动事件。

- 长按事件（即按下墙壁开关/调光器上的按钮时）在 **Subscribe to device local push updates** 被禁用时将无法工作。

- 基于设备在本地被打开或关闭的自动化将至少延迟一个轮询间隔（见下文）。

**Register for device long-press events**（注册设备长按事件）：当设备上的按钮被按住超过 2 秒时，WeMo 墙壁开关和调光器会通知 Home Assistant。此功能在 Home Assistant 中默认启用（见[下文](#long-press-events-and-triggers)）。如果此功能给您的设备带来问题，可以通过取消选择 **Register for device long-press events** 选项来禁用它。

## 模拟设备

各种模拟 WeMo 设备的软件通常使用替代端口。静态配置应包含端口值：

```yaml
# Example configuration.yaml entry with static device entries that include non-standard port numbers
wemo:
  static:
    - 192.168.1.23:52001
    - 192.168.52.172:52002
```

## 风扇

`wemo` 平台允许您在 Home Assistant 中控制您的 Belkin WeMo 加湿器。这包括对 Holmes 智能加湿器的支持。

如果启用了 `discovery` {% term integration %}，WeMo 设备将被自动发现。

### 属性

有几个属性可用于自动化和模板：

| 属性 | 描述 |
| --------- | ----------- |
| `current_humidity` | 一个整数，表示由设备内置湿度传感器测得的房间当前相对湿度百分比。
| `fan_mode` | 一个字符串，表示 WeMo 加湿器报告的当前风扇速度设置。
| `filter_expired` | 一个布尔值，表示滤芯是否已过期并需要更换。
| `filter_life` | 滤芯已使用的寿命（以百分比表示）。
| `target_humidity` | 一个整数，表示所需的相对湿度百分比（受限于设备的湿度设置，即 45、50、55、60 和 100）。
| `water level` | 一个字符串，表示水位是 Good（良好）、Low（低）还是 Empty（空）。

您可以使用标准的风扇动作来控制加湿器，例如打开或关闭它以及设置其速度。当您设置风扇速度时，速度 `low` 映射到 WeMo 加湿器的最低速度，`high` 映射到最高速度。WeMo 加湿器的低速和高速设置未被使用，这是由 Home Assistant 支持的风扇速度决定的。

{% include integrations/actions.md %}

## 长按事件和触发器

对于 WeMo 灯开关和调光器，按住设备上的按钮两秒钟将激活一个长按事件。长按可以通过使用 `event` 触发器或 `device` 触发器来触发自动化。对于 `event` 触发器，`event_type` 将为 `wemo_subscription_event`。事件数据将包含一个设置为 `LongPress` 值的 `type` 参数，以及一个指示被触发的调光器或灯开关的 `name` 参数。

以下是一个自动化实现示例：

```yaml
# Example automation
- id: long_press_living_room
  alias: "Toggle amplifier power"
  triggers:
  - trigger: event
    event_type: wemo_subscription_event
    event_data:
      type: LongPress
      name: Living Room
  actions:
    - action: media_player.toggle
      target:
        entity_id: media_player.amplifier
```

也可以通过自动化编辑器使用 `device` 自动化。在调光器或灯开关设备中查找 `Wemo button was pressed for 2 seconds` 触发器。

注意：由于 Home Assistant 接收长按事件的方式，通过 WeMo 应用修改任何规则可能导致长按事件停止工作，直到 Home Assistant 重启。Home Assistant 会修改本地设备的规则数据库以启用长按事件支持。此本地修改不会与云服务同步。来自云服务（通过应用）的任何规则更改很可能会覆盖 Home Assistant 所做的本地更改。
