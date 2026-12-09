---
description: 关于如何使用 Home Assistant 根据一天中的时间自动调节灯光色温的说明
ha_release: 0.21
ha_domain: flux
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Flux** {% term integration %} 会像电脑上的 flux 一样，根据昼夜节律改变您灯光的色温。白天灯光会很明亮，到了夜晚则逐渐变为红色/橙色。`flux` 开关在启动后会恢复其上一次的状态。

该 {% term integration %} 会根据一天中的时间更新您的灯光。它只会影响已开启且列在 flux 配置中的灯光。

白天（在 `start_time` 和 `sunset_time` 之间），灯光会从 `start_colortemp` 渐变到 `sunset_colortemp`。日落之后（在 `sunset_time` 和 `stop_time` 之间），灯光会从 `sunset_colortemp` 渐变到 `stop_colortemp`。如果在 `stop_time` 之后灯光仍然开启，它会继续将灯光调整为 `stop_colortemp`，直到灯光被关闭。渐变效果是通过定期更新灯光来实现的。

`sunset_time` 的值会根据您在 [Home Assistant 配置](/home-assistant/docs/configuration/basic)中指定的位置自动计算。

色温以开尔文（kelvin）为单位指定，可接受的值介于 1000 到 40000 开尔文之间。数值越低看起来越偏红，数值越高看起来越偏白。

如果您想以可变的时间间隔进行更新，可以将开关保持关闭状态，并在需要更新灯光时使用调用 `switch.<name>_update` 动作的自动化规则，其中 `<name>` 等于开关配置中的 `name:` 属性。

要在您的安装中使用 Flux 开关，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: flux
    lights:
      - light.desk
      - light.lamp
```

{% configuration %}
lights:
  description: 灯光实体（entity）的数组列表。
  required: true
  type: list
name:
  description: 显示此开关时使用的名称。
  required: false
  default: Flux
  type: string
start_time:
  description: 开始时间。
  required: false
  default: sunrise
  type: time
stop_time:
  description: 结束时间。
  required: false
  default: dusk
  type: time
start_colortemp:
  description: 开始时的色温。
  required: false
  default: 4000
  type: integer
sunset_colortemp:
  description: 日落时的色温。
  required: false
  default: 3000
  type: integer
stop_colortemp:
  description: 结束时的色温。
  required: false
  default: 1900
  type: integer
brightness:
  description: 灯光的恒定亮度。除了色温之外，亮度也会被调整，除非在此处指定了值。
  required: false
  type: integer
disable_brightness_adjust:
  description: 如果为 true，则不会调整亮度，只调整色温。
  required: false
  type: boolean
  default: false
mode:
  description: 选择将色温传递给灯光的方式。有效值为 `xy`、`mired`（kelvin 的别名）和 `rgb`。
  required: false
  default: xy
  type: string
transition:
  description: 灯光变化的过渡时间（以秒为单位）（较高的值可能并非所有灯具型号都支持）。
  required: false
  default: 30
  type: integer
interval:
  description: 灯光更新的频率（以秒为单位）。
  required: false
  default: 30
  type: integer
unique_id:
  description: 唯一标识此开关的 ID。将其设置为一个唯一值，以便通过用户界面进行自定义。
  required: false
  type: string
{% endconfiguration %}

{% term "`configuration.yaml`" %} 文件中条目的完整示例：

```yaml
# Example configuration.yaml entry
switch:
  - platform: flux
    lights:
      - light.desk
      - light.lamp
    name: Fluxer
    start_time: "7:00"
    stop_time: "23:00"
    start_colortemp: 4000
    sunset_colortemp: 3000
    stop_colortemp: 1900
    brightness: 200
    disable_brightness_adjust: true
    mode: xy
    transition: 30
    interval: 60
```
