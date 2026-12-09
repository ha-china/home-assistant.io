---
description: 关于如何在 Home Assistant 中设置灯的说明。
ha_release: pre 0.7
ha_domain: light
---

**Light** {% term integration %}（集成）允许您跟踪和控制各种灯泡。请阅读您的特定灯硬件对应的集成文档，了解如何启用它。

{% include integrations/building_block_integration.md %}

## 灯实体的状态和属性

灯 {% term entities %}（实体）可以具有以下 {% term states %}（状态）：`on` 或 `off`。可用属性列表取决于 {% term device %}（设备）。请参阅您的灯对应的集成文档。

<p class='img'>
  <img src='/home-assistant/images/integrations/light/state_light.png' alt='Screenshot of the States tab showing a light with the state on and its attributes, such as brightness and color'>
  一个状态为 <code>on</code> 的灯及其属性。
</p>

## 默认开启值

要设置灯开启时的默认颜色、亮度和过渡值，请创建一个自定义的 `light_profiles.csv`，通常位于您找到 {% term "`configuration.yaml`" %} 的默认配置文件夹中。

`light_profiles.csv` 必须包含表头。表头的格式为：

```txt
id,x,y,brightness,transition
```

- `id`：配置文件的名称，用于在动作调用中引用它。
- `x`：CIE 1931 色彩空间（xy 颜色）的 X 坐标。它是一个通常介于 0 和 1 之间的浮点数。
- `y`：CIE 1931 色彩空间的 Y 坐标。它是一个通常介于 0 和 1 之间的浮点数。
- `brightness`：要应用的亮度级别。它是一个介于 0 和 255 之间的字节值，而不是百分比。
- `transition`：一个可选的正整数，指定灯过渡到新状态的过渡时间（以秒为单位）。此列可以从文件中省略。

应为每个灯的实体标识符添加 `.default` 后缀以定义默认值。例如，对于 `light.ceiling_2`，`profile` 字段为 `light.ceiling_2.default`。要为所有灯定义默认值，可以使用标识符 `group.all_lights.default`。单个设置始终优先于 `all_lights` 的默认设置。

{% note %}
如果灯实体处于 `on` 状态，则只有在动作数据属性 `profile` 中调用默认配置文件时，才会应用其亮度，就像其他任何命名配置文件一样。除非在动作数据中另有指定，否则过渡属性将应用于所有 `light.turn_on`、`light.toggle` 和 `light.turn_off` 动作。
{% endnote %}

### `light_profiles.csv` 文件示例

```txt
id,x,y,brightness,transition
relax,0.5119,0.4147,144,2
concentrate,0.2921,0.2606,240,1
reading,0.4448,0.4066,200
light.living_room_lamp.default,0.4576,0.4101,180
light.bedroom_lamp.default,0.5014,0.4152,60,3
group.all_lights.default,0.4448,0.4066,254,2
```

{% include integrations/triggers_conditions_actions.md %}
