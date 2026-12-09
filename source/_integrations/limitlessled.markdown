---
description: 在 Home Assistant 中设置 LimitlessLED 的说明。
ha_release: pre 0.7
ha_domain: limitlessled
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**LimitlessLED** {% term integration %} 集成可以在 Home Assistant 中控制您的 LimitlessLED 灯。这些灯也被称为 EasyBulb、AppLight、AppLamp、MiLight、LEDme、dekolight 或 iLight。

LimitlessLED 灯泡是通过组来控制的，因此只有当灯泡单独位于一个组中时，您才能通过网桥控制单个灯泡。

注意：您可以将 `rgbw`、`rgbww`、`white` 和 `dimmer` 组分配给同一个组编号，实际上每个网桥最多可以有 16 个组（4 个 `rgbww`、4 个 `rgbw`、4 个 `white` 和 4 个 `dimmer`）。

详尽的 API 存档可以在[这里](https://github.com/Supernova4422/LimitlessLED-DevAPI)找到。

## 设置

在配置 Home Assistant 之前，请确保您可以使用 MiLight 移动应用程序控制您的灯泡或 LED。接下来，找到您的网桥的 IP 地址。您可以通过路由器或类似 Fing 的移动应用程序（[Android](https://play.google.com/store/apps/details?id=com.overlook.android.fing) 或 [iTunes](https://apps.apple.com/app/id430921107)）来完成此操作。

要将 `limitlessled` 添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: limitlessled
    bridges:
      - host: 192.168.1.10
        groups:
        - number: 1
          name: Bedroom
        - number: 2
          type: rgbw
          name: Bathroom
        - number: 3
          type: rgbw
          name: Kitchen
          fade: true
        - number: 4
          type: dimmer
          name: Livingroom
      - host: 192.168.1.11
        groups:
        - number: 1
          name: Living Room & Hall
        - number: 1
          type: bridge-led
          name: Bridge Light
```

{% configuration %}
bridges:
  description: 网桥列表。
  required: true
  type: list
  keys:
    host:
      description: 设备的 IP 地址，例如 `192.168.1.32`。
      required: true
      type: string
    version:
      description: 网桥版本。
      required: false
      default: 6
      type: integer
    port:
      description: 网桥端口。对于早于 `v6` 的网桥，请选择 `8899`。
      required: false
      default: 5987
      type: integer
    groups:
      description: 可用组的列表。
      required: true
      type: list
      keys:
        number:
          description: 组编号（`1`-`4`）。对应遥控器上的组编号。只有当类型不同时，这些编号才可以重叠。
          required: true
          type: integer
        name:
          description: 您喜欢的任何名称。在所有已配置的组中必须唯一。
          required: true
          type: string
        type:
          description: 组的类型。可选择 `rgbww`、`rgbw`、`white`、`bridge-led` 或 `dimmer`。使用 `bridge-led` 可控制较新 Wi-Fi 网桥的内置 LED。
          required: false
          default: rgbw
          type: string
        fade:
          description: 渐变行为。如果开启（true），组在关闭前会先渐变熄灭。这使得过渡更加自然，但代价是墙壁开关的可用性，因为如果灯被断电重启，它会以最低亮度重新亮起。
          required: false
          default: false
          type: boolean
{% endconfiguration %}

### 夜间效果

LimitlessLED 有一个 `night` 效果，可用于将灯光调暗到 `brightness: 1` 以下。这种夜间模式旨在将灯临时变成小夜灯。当同时使用墙壁开关时，这种模式尤其有用。例如，当灯使用 `night` 效果时，将其恢复到之前亮度水平的一种方法（除了使用 Home Assistant 之外）是通过墙壁开关将灯关闭然后再打开。

请注意，使用 `night` 效果时不能使用 `brightness`、`color` 和 `temperature` 属性。您可以通过普通 `light.turn_on` 动作的 `effect` 属性来开启 `night` 效果。以下是一个示例：

```yaml
automation:
  - alias: "..."
    triggers:
      # ...
    actions:
      - action: light.turn_on
        target:
          entity_id:
            - light.office
            - light.kitchen
        data:
          effect: night
```

### 属性

一般属性用法请参阅 [light](/home-assistant/integrations/light/) 文档，但请记住以下针对 LimitlessLED 的特定说明。

- **RGBWW**（仅在 v6 网桥上受支持）
  - *颜色*：LimitlessLED 色谱上有 25,856 种可能的颜色。对于颜色，可以使用色相和饱和度，但不能使用亮度。如果您选择了带有亮度的颜色，Home Assistant 将计算出最接近的有效 LimitlessLED 颜色。在白色模式下，可以设置色温。
  - *色温*：有 101 个色温级别。
  - *亮度*：有 101 个亮度级别。
- **RGBW**
  - *颜色*：LimitlessLED 色谱上有 256 种可能的颜色。不能使用饱和度和亮度等颜色属性——只能使用色相。唯一的例外是白色（根据 RGBW 灯泡的类型，可能是暖白或冷白）。如果您选择了带有饱和度或亮度的颜色，Home Assistant 将计算出最接近的有效 LimitlessLED 颜色。
  - *亮度*：Wi-Fi 网桥 v6 支持 101 个亮度级别；较旧的版本仅支持 25 个。
- **White**
  - 使用旧版 Wi-Fi 网桥（v6 之前）时，正如您在 MiLight 移动应用程序上可以观察到的，您无法选择特定的亮度或色温——您只能逐级调高或调低每个属性。没有指示您当前处于哪个级别。这一限制，加上 LimitlessLED 传输不可靠的特性，意味着设置白色灯泡的属性只能尽力而为。唯一非常可靠的设置是每个属性的最小值和最大值。
  - *色温*：Wi-Fi 网桥 v6 支持 101 个色温级别；较旧的版本仅支持 10 个。
  - *亮度*：Wi-Fi 网桥 v6 支持 101 个亮度级别；较旧的版本仅支持 10 个。
- **Dimmer**（仅在 v6 网桥上受支持）
  - 此类型适用于单色 LED 调光器，例如 1CH MiLight 调光模块或类似产品。此类型仅受版本 6 的 Wi-Fi 网桥支持。
  - *亮度*：Wi-Fi 网桥 v6 支持 101 个亮度级别。
- **过渡**
  - 如果设置了过渡时间，组将在指定的持续时间内从当前设置过渡到目标设置。无法从白色过渡或过渡到白色——颜色会立即改变。

### 初始化与同步

启动 Home Assistant 时，将显示最后记录的状态。这可能与灯泡的实际状态不再匹配。

如果在 Home Assistant 运行期间，您通过 MiLight 移动应用程序或其他方式控制 LimitlessLED 灯，Home Assistant 无法跟踪这些更改，您可能会看到过时的信息。

这种缺乏同步的情况是由于 LimitlessLED 的限制所致。

<p class='img'>
<img src='/home-assistant/images/screenshots/limitlessled_assumed_state.png' />
</p>

由于 LimitlessLED 灯的状态可能已过时，Home Assistant 将电源开关显示为两个按钮而不是切换开关。这确保即使假定的状态有误，也可以通过单击设置电源。您可以通过[自定义](/home-assistant/docs/configuration/customizing-entities/)更改为使用电源切换开关：

```yaml
homeassistant:
  customize_domain:
    light:
      assumed_state: false
```
