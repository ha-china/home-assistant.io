---
description: 将 WLED 与 Home Assistant 集成的说明。
ha_release: 0.102
ha_domain: wled
---

[WLED](https://kno.wled.ge) 是一个快速且功能丰富的 ESP8266/ESP32 网页服务器实现，用于控制 NeoPixel LED（如 WS2812B、WS2811、SK6812 及类似产品）和基于 SPI 的芯片组（如 WS2801 和 APA102）。

## 使用场景

WLED 可以通过多种方式增强您的家庭自动化：

- 氛围灯光效果：创建动态灯光场景，响应音乐、一天中的时间或家中的事件，为任何房间增添氛围。
- 状态指示器：使用不同的颜色和效果来可视化信息，例如显示您的 Home Assistant 状态、即将到来的天气状况或日历事件。
- 娱乐和游戏：在电影之夜、游戏或聚会期间，通过同步的效果和颜色变化控制 LED 灯带。
- 节能的装饰照明：用节能的 LED 灯带替代传统的装饰照明，同时保持完全的控制和自动化。
- 智能家居通知：在重要事件发生时触发特定的灯光效果来设置视觉提醒，例如门铃按下或安全警报。

## 前提条件

{% important %}
此集成需要运行 WLED 0.14.0 或更新版本的 WLED 设备。
{% endimportant %}

您可以通过访问 [WLED 网页安装器](https://install.wled.me/) 或从 [WLED GitHub 发布页面](https://github.com/wled/WLED/releases) 下载最新版本，在您的设备上安装最新版本的 WLED。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "WLED 设备的主机名或 IP 地址。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Keep Master Light:
  description: 保留主灯（控制整个 WLED 设备的主灯实体），即使只有 1 个分段。这可确保主灯始终存在，以防您正在自动化地动态添加和移除分段。
{% endconfiguration_basic %}

## 支持的功能

**WLED** 集成提供以下实体。

### 灯

此{% term integration %}将 WLED 设备作为灯添加到 Home Assistant 中。
Home Assistant 将 LED 灯带的每个分段视为一个单独的灯{% term entity %}。

仅支持 Home Assistant 中灯的原生支持功能（包括效果）。

#### 使用 WLED 分段

WLED 可以将单个 LED 灯带拆分为多个分段。这些分段可以在 WLED 和 Home Assistant 中分别控制。

如果 WLED 定义了 1 个分段（默认情况），该分段控制整个 LED 灯带。Home Assistant 会创建一个灯{% term entity %}来控制该灯带。

如果 WLED 有 2 个或更多分段，每个分段在 Home Assistant 中都会获得自己的灯{% term entity %}。此外，还会创建一个主灯{% term entity %}。该主{% term entity %}控制灯带电源以及应用于所有分段的整体亮度。

此外，还会为每个分段创建下文所述的选择、数字和开关实体。

### 选择

此{% term integration %}为来自 WLED 的以下信息提供[选择实体](/home-assistant/integrations/select)：

- Live override：控制 WLED 如何处理传入的实时数据（关闭、开启或直到设备重启）。
- Playlist：激活在 WLED 设备上配置的播放列表。
- Preset：激活在 WLED 设备上配置的预设。
- 调色板（每个分段）：选择当前效果使用的调色板。

### 数字

此{% term integration %}提供[数字实体](/home-assistant/integrations/number)来控制以下特定于分段的设置：

- 强度
- 速度

### 传感器

此{% term integration %}为来自 WLED 的以下信息提供[传感器实体](/home-assistant/integrations/sensor)：

- 估计电流（单位为 mA，仅在设备上配置了自动亮度限制器时可用）
- 最大电流（单位为 mA，仅在设备上配置了自动亮度限制器时可用）
- LED 数量
- 运行时间（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- 可用内存（单位为字节，默认禁用）
- Wi-Fi 信号强度（单位为 %，默认禁用）
- Wi-Fi 信号强度（RSSI，单位为 dBm，默认禁用）
- Wi-Fi 信道（默认禁用）
- Wi-Fi BSSID（默认禁用）
- IP 地址

当设备安装了测量温度或湿度的 usermod 时，该{% term integration %}也会为它们添加传感器：

- 温度，来自 Temperature usermod（如 DS18B20 传感器）或 SHT usermod
- 湿度，来自 SHT usermod
- ESP 芯片的内部温度，来自 Internal Temperature usermod（默认禁用）

一旦 usermod 报告读数，这些传感器就会以其配置的单位显示。

### 开关

该{% term integration %}还会创建多个[开关实体](/home-assistant/integrations/switch)。

#### 夜灯

切换 WLED 的夜灯功能，该功能可在可配置的时长内逐渐调暗灯光。

可以在 WLED 设备本身的 **Settings** > **LED Preferences** > **Timed light** 下进行配置。

#### 同步接收和同步发送

切换多个 WLED 设备之间的同步。
可以在 WLED 设备本身的 **Settings** > **Sync Interfaces** > **WLED Broadcast** 下进行配置。

[WLED 同步文档](https://kno.wled.ge/interfaces/udp-notifier/)

#### 音频响应

切换 AudioReactive usermod，该功能使声音响应效果跟随 WLED 设备上麦克风或线路输入拾取的音频。仅当设备上安装了 AudioReactive usermod 时才会创建此开关。

[WLED AudioReactive 文档](https://kno.wled.ge/advanced/audio-reactive/)

#### 反向

反转分段上 LED 效果的方向。每个分段创建一个开关。

#### 冻结

冻结分段上的 LED 效果。每个分段创建一个开关。

### 按钮

此{% term integration %}提供以下[按钮实体](/home-assistant/integrations/button)：

- 重启：重启 WLED 设备。
- 下一个播放列表条目：将正在运行的播放列表跳到其下一个条目。此按钮仅在 WLED 0.15.0 或更新版本上可用。

### 更新

该{% term integration %}具有[更新实体](/home-assistant/integrations/update/)，
提供 WLED 最新可用版本的信息，并指示是否有固件更新可供安装。

固件更新可以直接从 Home Assistant 触发并安装到您的 WLED 设备上。

除非您使用的是 WLED 的 beta 版本，否则更新{% term entity %}只会提供稳定版本的更新。在这种情况下，更新{% term entity %}也会提供更新版本的 beta 版本。

## 数据更新

默认情况下，官方 WLED 构建版本启用了 WebSocket 服务器，这让集成可以直接从设备接收实时更新（“推送”数据）。

集成启动时，首先尝试使用 [WebSocket](https://kno.wled.ge/interfaces/websocket/) 进行连接。如果设备固件不支持 WebSocket（例如编译时未包含该功能的自定义 WLED 构建版本），集成会自动回退到{% term polling %}，默认每 10 秒获取一次数据。
关于新 WLED 版本的信息会独立检查，每 3 小时一次，与连接的设备数量无关。

## 已知限制

- WLED 在 Home Assistant 中为每个分段仅公开一种颜色模型。
  这意味着**混合类型的 LED 灯带**——例如 **RGB + CCT** 或 **RGBW + CCT** 组合——目前无法在 Home Assistant 中独立控制其 RGB 和 CCT 通道。
  使用此类灯带时，一次只能激活一个色温或色调。

- 该集成依赖于 WLED JSON API。
  禁用或移除部分 API 的自定义 WLED 构建版本（例如关闭 JSON 接口而仅使用 HTTP + MQTT）不受支持。

- 依赖于**声音响应**或 **2D 矩阵**功能的实时效果会出现在效果列表中，但如果 WLED 实例编译时未包含这些功能，则可能无法正确运行。

- 集成不会使用在 WLED 中配置的自定义分段名称。分段始终使用其索引命名（例如，“Segment 1”、“Segment 2”），无论在 WLED 界面中分配了什么名称。

- 除了开启和关闭 AudioReactive usermod 之外，集成不会控制 WLED 的 usermod。usermod 的设置（例如 AudioReactive 麦克风的增益）不可用。

- 没有分段主控制来通过单个操作将更改（颜色、效果、亮度）应用到所有分段。要同时控制多个分段，您可以使用[灯组](/home-assistant/integrations/group#light-group)将它们分组，但这会为每个分段发送单独的请求，与 WLED 原生的多分段控制相比，过渡可能不够平滑。

- 通过集成只能设置分段的主颜色。许多 WLED 效果使用的次级和三级颜色无法直接从 Home Assistant 控制。解决方法是在 WLED 应用程序或网页界面中配置这些颜色，将配置保存为预设，然后从 Home Assistant 激活该预设——预设会恢复所有颜色，包括次级和三级颜色。

## 支持的设备

该集成需要 **WLED 0.14.0 或更新版本**。
适用于 ESP8266 和 ESP32 的官方 WLED 版本均得到完全支持。

WLED 支持的大多数标准数字 LED 芯片组——例如 **WS2812B**、**WS2811**、**SK6812**、**APA102** 或 **WS2801**——都可以在 Home Assistant 中正常使用所有公开的功能。

但是，某些 LED 配置的功能有限：

- **模拟 RGB + CCT** 或**数字 RGBCCT** 灯带，例如 **WS2508** 或混合 **RGB + CCT** 设置，无法使用单独的滑块控制颜色和色温。
Home Assistant 一次只能管理一种颜色模型。

## 自动化示例

### 激活随机效果

您可以使用如下动作来自动化更改效果：

```yaml
action: light.turn_on
target:
  entity_id: light.wled
data:
  effect: "{{ state_attr('light.wled', 'effect_list') | random }}"
```

建议选择与您的 WLED 设备功能相匹配的效果（例如 1D、2D 或 Sound Reactive）。您可以参考 [WLED 效果列表](https://kno.wled.ge/features/effects/) 来探索可用的选项。一旦确定了兼容的效果，就可以根据它们的 ID 进行随机化。

以下是如何选择 ID 在 1 到 117 之间的随机效果（不包括已停用的效果）的示例：

```yaml
action: light.turn_on
target:
  entity_id: light.wled
data:
  effect: "{{ state_attr('light.wled', 'effect_list')[1:118] | reject('equalto', 'RSVD') | list | random }}"
```

### 激活随机调色板

激活随机调色板与上述随机效果非常相似，
可以通过从可用的调色板选择{% term entity %}中随机选择一个来完成。

```yaml
action: select.select_option
target:
  entity_id: select.wled_color_palette
data:
  option: "{{ state_attr('select.wled_color_palette', 'options') | random }}"
```

### 激活预设

激活预设是将 WLED 灯设置为特定配置的简便方法。以下是将 WLED 灯设置为名为 My Preset 的预设的动作示例：

```yaml
- action: light.turn_on
  target:
    entity_id: light.wled
- action: select.select_option
  target:
    entity_id: select.wled_preset
  data:
    option: "My Preset"
```

当预设被激活且之后灯的状态被修改时（例如，使用 `light.turn_on` 动作），预设可能会被重置为空值。
这可能会影响诸如 `select.select_next` 之类的服务，它们将从头开始
而不是继续循环。

如果您想直接从灯卡片的效果列表中选择预设，可以使用[模板灯](/home-assistant/integrations/template/#wrapping-wled-presets-as-light-effects)来包装 WLED 设备并将其预设作为效果公开。

### 使用特定调色板名称的自动化

可以通过先调用 `light.turn_on` 动作，然后调用 `select.select_option` 动作选择调色板，再调用 `number.set_value` 动作设置强度，并再次调用以设置速度，来创建一个打开 WLED 灯、选择特定调色板并设置强度和速度的自动化。

以下是将所有这些组合到一个自动化中的示例：

```yaml
- alias: "Turn on WLED rain effect when weather changes to rainy"
  triggers:
    - trigger: state
      entity_id: sensor.weather_condition
      to: "rainy"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.wled
      data:
        effect: "Rain"
    - action: select.select_option
      target:
        entity_id: select.wled_color_palette
      data:
        option: "Breeze"
    - action: number.set_value
      target:
        entity_id: number.wled_intensity
      data:
        value: 200
    - action: number.set_value
      target:
        entity_id: number.wled_speed
      data:
        value: 255
```

## 故障排除

### 由于 MAC 地址不匹配导致设备设置失败

#### 症状

**“设置失败：MAC 地址与配置的设备不匹配。预期连接到 MAC 为 XX:XX:XX:XX:XX:01 的设备，但连接到了 MAC 为 XX:XX:XX:XX:XX:02 的设备。”**

在设置或加载集成时，Home Assistant 报告所连接设备的 MAC 地址与配置中存储的 MAC 地址不匹配。

#### 描述

此错误表明 Home Assistant 在使用相同 IP 地址的情况下连接到了与预期不同的设备。

最常见的原因是 DHCP 地址重用。这通常发生在以下情况：

- 原设备处于离线状态或暂时断开连接。
- 路由器将其 IP 地址重新分配给了另一台设备。
- Home Assistant 尝试连接到旧的 IP 地址，却连接到了具有不同 MAC 地址的另一台设备。

为避免控制或与错误的设备通信，集成会验证 MAC 地址，如果不匹配则停止设置。

#### 解决方法

要解决此问题，请按照以下步骤操作：

1. 在 Home Assistant 中打开集成设置。
2. 从受影响集成的菜单中选择 **重新配置**。
3. 核实当前配置的 IP 地址。
4. 如果设备的 IP 地址已更改，请输入正确的 IP 地址。
5. 提交表单以更新配置。

如果您不确定正确的 IP 地址，可以尝试以下操作：

- 在路由器或 DHCP 服务器中查看该设备当前的 IP 分配。
- 确保 IP 地址与您正在配置的设备相匹配。

为减少此问题再次发生的可能性，您可以：

- 在路由器中为该设备配置 DHCP 保留。
- 为该设备分配静态 IP 地址。
在许多情况下，此问题会自动解决。当 Home Assistant 在新的 IP 地址上发现该设备时，集成可能会自行更新配置并恢复连接，无需手动操作。

如果错误仍然存在，则需要使用正确的 IP 地址重新配置集成。

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
