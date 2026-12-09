---
title: "卡片功能"
description: "为您的仪表盘卡片添加快捷控制，例如灯光的亮度滑块、风扇速度选择器或温度设定点。"
related:
  - docs: /dashboards/humidifier/
    title: 加湿器卡片
  - docs: /dashboards/thermostat/
    title: 温控器卡片
  - docs: /dashboards/tile/
    title: 磁贴卡片
---

一些仪表盘卡片支持功能（features）。这些小部件为卡片添加快捷控制。支持的功能取决于卡片和实体的能力。一张卡片可以添加多个功能。

<p class='img'><img src='/home-assistant/images/dashboards/features/screenshot-tile-feature-grid.png' alt="带有功能的磁贴卡片截图。">
带有功能的磁贴卡片截图。
</p>

以下卡片可以启用功能：

- [加湿器](/home-assistant/dashboards/humidifier/)
- [温控器](/home-assistant/dashboards/thermostat/)
- [磁贴](/home-assistant/dashboards/tile/)
- [区域](/home-assistant/dashboards/area/)

## 自定义功能

1. 编辑卡片并打开**功能**部分。
2. 要为卡片添加其他功能，请选择**添加功能**。
   - **信息**：功能可用的选项取决于实体和功能类型。
     - 例如，并非所有实体都有[开关](#toggle)或[计数器操作](#counter-actions)。
3. 在磁贴卡片上，您可以调整功能的位置。
   - 在**功能** > **功能位置**下，选择**底部**或**内联**：

   ![屏幕录制，展示如何在磁贴卡片中显示的温控器上重新排列 HVAC 模式。](/home-assistant/images/dashboards/features/tile-card-feature-position.png)

4. 重新排列功能：
   - 磁贴卡片的某些功能，例如预设或温控器的 HVAC 模式，可以显示按钮。
   - 要重新排列按钮，请启用**自定义**，然后将按钮拖放到相应位置。
   - 如果您不喜欢按钮，可以改用**下拉菜单**代替。
     - 在**样式**下，选择**下拉菜单**选项。
  
    ![屏幕录制，展示如何在磁贴卡片中显示的温控器上重新排列 HVAC 模式。](/home-assistant/images/blog/2024-05/tile-card-reorder-features.gif)


## 报警模式

显示用于布防和撤防[报警](/home-assistant/integrations/alarm_control_panel)按钮的小部件。

{% include dashboard/demo.html demo="feature_alarm_modes" caption="带有报警模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "alarm-modes"
    modes:
      - armed_home
      - armed_away
      - armed_night
      - armed_vacation
      - armed_custom_bypass
      - disarmed
```

{% configuration features %}
type:
  required: true
  description: "`alarm-modes`"
  type: string
modes:
  required: false
  description: 要在卡片上显示的模式列表。该列表可以包含 `armed_home`、`armed_away`、`armed_night`、`armed_vacation`、`armed_custom_bypass` 和 `disarmed`。如果未设置，将显示实体支持的所有模式。
  type: list
{% endconfiguration %}

## 条形仪表

以水平条形式显示数字[传感器](/home-assistant/integrations/sensor)状态的小部件。

{% include dashboard/demo.html demo="feature_bar_gauge" caption="带有条形仪表功能的磁贴卡片。" %}

```yaml
features:
  - type: "bar-gauge"
    min: 0
    max: 100
    segments:
      - from: 0
        color: '#db4437'
      - from: 35.5
        color: '#ffa600'
      - from: 40
        color: '#43a047'
      - from: 60
        color: '#ffa600'
      - from: 65
        color: '#db4437'
```

{% configuration features %}
type:
  required: true
  description: "`bar-gauge`"
  type: string
min:
  required: false
  description: 仪表范围的最小值。
  type: integer
  default: 0
max:
  required: false
  description: 仪表范围的最大值。
  type: integer
  default: 100
severity:
  required: false
  description: 允许为不同数值设置颜色。
  type: map
  keys:
    green:
      required: false
      description: 从该值开始显示绿色。
      type: float
    yellow:
      required: false
      description: 从该值开始显示黄色。
      type: float
    red:
      required: false
      description: 从该值开始显示红色。
      type: float
segments:
  required: false
  description: 颜色及其对应起始值的列表。分段将覆盖严重性设置。
  type: list
  keys:
    from:
      required: true
      description: 从该值开始显示颜色。
      type: float
    color:
      required: true
      description: 分段的颜色，可以是任何 CSS 颜色声明，例如 "red"、"#0000FF" 或 "rgb(255, 120, 0)"。
      type: string
{% endconfiguration %}

## 按钮

显示用于控制[按钮](/home-assistant/integrations/button)、[input_button](/home-assistant/integrations/input_button)、[场景](/home-assistant/integrations/scene)或[脚本](/home-assistant/integrations/script)的按钮的小部件。

{% include dashboard/demo.html demo="feature_button" caption="带有按钮功能的磁贴卡片。" %}

```yaml
features:
  - type: "button"
    action_name: "Press"
    data:
      variable: some_value
```

{% configuration features %}
type:
  required: true
  description: "`button`"
  type: string
action_name:
  required: false
  type: string
  description: 按钮内的文本。
  type: string
data:
  required: false
  description: 执行动作时传递的附加数据。仅适用于脚本。
  type: map
{% endconfiguration %}

## 空调风扇模式

显示用于控制[空调](/home-assistant/integrations/climate)设备风扇模式的按钮或图标的小部件。

{% include dashboard/demo.html demo="feature_climate_fan_modes" caption="带有空调风扇模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "climate-fan-modes"
    style: "icons"
    fan_modes:
      - "off"
      - low
      - medium
      - high
```

{% configuration features %}
type:
  required: true
  description: "`climate-fan-modes`"
  type: string
style:
  required: false
  description: "风扇模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: dropdown
fan_modes:
  required: false
  description: 要在卡片上显示的风扇模式列表。该列表可以包含 `on`、`off`、`auto`、`low`、`medium`、`high`、`middle`、`focus` 和 `diffuse` 或任何其他自定义风扇模式。如果未设置，将显示实体支持的所有风扇模式。
  type: list
{% endconfiguration %}

## 空调 HVAC 模式

显示用于控制[空调](/home-assistant/integrations/climate) HVAC 模式的按钮的小部件。

{% include dashboard/demo.html demo="feature_climate_hvac_modes" caption="带有空调 HVAC 模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "climate-hvac-modes"
    hvac_modes:
      - auto
      - heat_cool
      - heat
      - cool
      - dry
      - fan_only
      - "off"
```

{% configuration features %}
type:
  required: true
  description: "`climate-hvac-modes`"
  type: string
style:
  required: false
  description: "模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: icons
hvac_modes:
  required: false
  description: 要在卡片上显示的模式列表。该列表可以包含 `auto`、`heat_cool`、`heat`、`cool`、`dry`、`fan_only` 和 `off`。如果未设置，将显示实体支持的所有 HVAC 模式。
  type: list
{% endconfiguration %}

## 空调预设模式

显示用于控制[空调](/home-assistant/integrations/climate)预设模式的按钮或图标的小部件。

{% include dashboard/demo.html demo="feature_climate_preset_modes" caption="带有空调预设模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "climate-preset-modes"
    style: "icons"
    preset_modes:
      - home
      - eco
```

{% configuration features %}
type:
  required: true
  description: "`climate-preset-modes`"
  type: string
style:
  required: false
  description: "预设模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: dropdown
preset_modes:
  required: false
  description: 要在卡片上显示的预设模式列表。该列表可以包含 `eco`、`away`、`boost`、`comfort`、`home`、`sleep` 和 `activity` 或任何其他自定义预设模式。如果未设置，将显示实体支持的所有预设模式。
  type: list
{% endconfiguration %}

## 空调摆动模式

显示用于控制[空调](/home-assistant/integrations/climate)摆动模式的下拉菜单或图标的小部件。

{% include dashboard/demo.html demo="feature_climate_swing_modes" caption="带有空调摆动模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "climate-swing-modes"
    style: "icons"
    swing_modes:
      - "on"
      - "off"
```

{% configuration features %}
type:
  required: true
  description: "`climate-swing-modes`"
  type: string
style:
  required: false
  description: "摆动模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: dropdown
swing_modes:
  required: false
  description: 要在卡片上显示的摆动模式列表。该列表可以包含 `on`、`off` 或您的空调设备支持的任何其他自定义摆动模式。如果未设置，将显示实体支持的所有摆动模式。
  type: list
{% endconfiguration %}

## 空调水平摆动模式

显示用于控制[空调](/home-assistant/integrations/climate)水平摆动模式的下拉菜单或图标的小部件。

{% include dashboard/demo.html demo="feature_climate_swing_horizontal_modes" caption="带有空调水平摆动模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "climate-swing-horizontal-modes"
    style: "dropdown"
    swing_horizontal_modes:
      - "on"
      - "off"
```

{% configuration features %}
type:
  required: true
  description: "`climate-swing-horizontal-modes`"
  type: string
style:
  required: false
  description: "水平摆动模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: dropdown
swing_horizontal_modes:
  required: false
  description: 要在卡片上显示的水平摆动模式列表。该列表可以包含 `on`、`off` 或您的空调设备支持的任何其他自定义水平摆动模式。如果未设置，将显示实体支持的所有水平摆动模式。
  type: list
{% endconfiguration %}

## 计数器操作

显示用于递增、递减和重置[计数器](/home-assistant/integrations/counter)的按钮的小部件。

{% include dashboard/demo.html demo="feature_counter_actions" caption="带有计数器操作功能的磁贴卡片。" %}

```yaml
features:
  - type: "counter-actions"
    actions:
      - increment
      - decrement
      - reset
```

{% configuration features %}
type:
  required: true
  description: "`counter-actions`"
  type: string
actions:
  required: false
  description: 要在卡片上显示的操作列表。该列表可以包含 `increment`、`decrement` 和 `reset`。如果未设置，将显示实体支持的所有操作。
  type: list
{% endconfiguration %}

## 窗帘打开/关闭

显示用于打开、关闭或停止[窗帘](/home-assistant/integrations/cover)的按钮的小部件。

{% include dashboard/demo.html demo="feature_cover_open_close" caption="带有窗帘打开/关闭功能的磁贴卡片。" %}

```yaml
features:
  - type: "cover-open-close"
```

{% configuration features %}
type:
  required: true
  description: "`cover-open-close`"
  type: string
{% endconfiguration %}

## 窗帘位置

显示用于控制[窗帘](/home-assistant/integrations/cover)位置的滑块的小部件。

{% include dashboard/demo.html demo="feature_cover_position" caption="带有窗帘位置功能的磁贴卡片。" %}

```yaml
features:
  - type: "cover-position"
```

{% configuration features %}
type:
  required: true
  description: "`cover-position`"
  type: string
{% endconfiguration %}

## 窗帘收藏位置

显示[窗帘](/home-assistant/integrations/cover)收藏位置下拉菜单的小部件。

您可以在窗帘的 {% term "more info dialog" %} 中自定义收藏位置。要编辑它们，请长按某个收藏位置。

{% include dashboard/demo.html demo="feature_cover_position_favorite" caption="带有窗帘收藏位置功能的磁贴卡片。" %}

```yaml
features:
  - type: "cover-position-favorite"
```

{% configuration features %}
type:
  required: true
  description: "`cover-position-favorite`"
  type: string
{% endconfiguration %}

## 窗帘倾斜

显示用于打开、关闭或停止[窗帘](/home-assistant/integrations/cover)的按钮的小部件。

{% include dashboard/demo.html demo="feature_cover_tilt" caption="带有窗帘倾斜功能的磁贴卡片。" %}

```yaml
features:
  - type: "cover-tilt"
```

{% configuration features %}
type:
  required: true
  description: "`cover-tilt`"
  type: string
{% endconfiguration %}

## 窗帘收藏倾斜位置

显示[窗帘](/home-assistant/integrations/cover)收藏倾斜位置下拉菜单的小部件。

您可以在窗帘的 {% term "more info dialog" %} 中自定义收藏位置。要编辑它们，请长按某个收藏位置。

{% include dashboard/demo.html demo="feature_cover_tilt_favorite" caption="带有窗帘收藏倾斜位置功能的磁贴卡片。" %}

```yaml
features:
  - type: "cover-tilt-favorite"
```

{% configuration features %}
type:
  required: true
  description: "`cover-tilt-favorite`"
  type: string
{% endconfiguration %}

## 窗帘倾斜位置

显示用于控制[窗帘](/home-assistant/integrations/cover)倾斜位置的滑块的小部件。

{% include dashboard/demo.html demo="feature_cover_tilt_position" caption="带有窗帘倾斜位置功能的磁贴卡片。" %}

```yaml
features:
  - type: "cover-tilt-position"
```

{% configuration features %}
type:
  required: true
  description: "`cover-tilt-position`"
  type: string
{% endconfiguration %}

## 日期

显示按钮以使用日期选择器对话框为[日期](/home-assistant/integrations/date)、[日期时间](/home-assistant/integrations/datetime)和[输入日期时间](/home-assistant/integrations/input_datetime)实体选择日期的小部件。

{% include dashboard/demo.html demo="feature_date" caption="带有日期功能的磁贴卡片。" %}

```yaml
features:
  - type: "date-set"
```

{% configuration features %}
type:
  required: true
  description: "`date-set`"
  type: string
{% endconfiguration %}

## 风扇方向

显示用于更改[风扇](/home-assistant/integrations/fan)方向的控制的小部件。

{% include dashboard/demo.html demo="feature_fan_direction" caption="带有风扇方向功能的磁贴卡片。" %}

```yaml
features:
  - type: "fan-direction"
```

{% configuration features %}
type:
  required: true
  description: "`fan-direction`"
  type: string
{% endconfiguration %}

## 风扇摆头

显示用于更改[风扇](/home-assistant/integrations/fan)摆头状态的控制的小部件。

{% include dashboard/demo.html demo="feature_fan_oscillate" caption="带有风扇摆头功能的磁贴卡片。" %}

```yaml
features:
  - type: "fan-oscillate"
```

{% configuration features %}
type:
  required: true
  description: "`fan-oscillate`"
  type: string
{% endconfiguration %}

## 风扇预设模式

显示用于控制[风扇](/home-assistant/integrations/fan)预设模式的按钮或图标的小部件。

{% include dashboard/demo.html demo="feature_fan_preset_modes" caption="带有风扇预设模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "fan-preset-modes"
    preset_modes:
      - auto
      - smart
      - sleep
      - 'on'
```

{% configuration features %}
type:
  required: true
  description: "`fan-preset-modes`"
  type: string
style:
  required: false
  description: "预设模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: dropdown
preset_modes:
  required: false
  description: 要在卡片上显示的预设模式列表。该列表可以包含任何受支持的预设模式。如果未设置，将显示实体支持的所有预设模式。
  type: list
{% endconfiguration %}

## 风扇速度
用于显示[风扇](/home-assistant/integrations/fan)速度控件的组件。

{% include dashboard/demo.html demo="feature_fan_speed" caption="带有风扇速度功能的磁贴卡片。" %}

可用的样式取决于您的风扇支持多少档速度：

- 仅支持开/关的风扇始终使用按钮。
- 支持 2 到 5 档速度的风扇默认使用按钮，但您可以切换为滑块。
- 支持 6 到 10 档速度的风扇默认使用滑块，但您可以切换为按钮。
- 支持超过 10 档速度的风扇始终使用滑块。

如果按钮无法适应卡片的宽度，则会显示滑块，无论按钮是默认设置还是您自己的选择。

```yaml
features:
  - type: "fan-speed"
    style: "buttons"
```

{% configuration features %}
type:
  required: true
  description: "`fan-speed`"
  type: string
style:
  required: false
  description: "要显示的控件样式。可以是 `buttons` 或 `slider`。默认值取决于风扇支持的速度档数。见上文。"
  type: string
{% endconfiguration %}

## 加湿器模式

用于显示按钮或图标以控制[加湿器](/home-assistant/integrations/humidifier)模式的组件。

{% include dashboard/demo.html demo="feature_humidifier_modes" caption="带有加湿器模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "humidifier-modes"
    style: "icons"
    modes:
      - home
      - eco
```

{% configuration features %}
type:
  required: true
  description: "`humidifier-modes`"
  type: string
style:
  required: false
  description: "模式的显示方式。可以是 `dropdown` 或 `icons`。"
  type: string
  default: dropdown
modes:
  required: false
  description: 要在卡片上显示的模式列表。该列表可以包含 `normal`、`eco`、`away`、`boost`、`comfort`、`home`、`sleep`、`auto` 和 `baby`，或任何其他自定义模式。如果未设置，则显示实体支持的所有模式。
  type: list
{% endconfiguration %}

## 加湿器开关

用于显示按钮以打开或关闭[加湿器](/home-assistant/integrations/humidifier)的组件。

{% include dashboard/demo.html demo="feature_humidifier_toggle" caption="带有加湿器开关功能的磁贴卡片。" %}

```yaml
features:
  - type: "humidifier-toggle"
```

{% configuration features %}
type:
  required: true
  description: "`humidifier-toggle`"
  type: string
{% endconfiguration %}

## 割草机命令

用于显示按钮以控制[割草机](/home-assistant/integrations/lawn_mower)的组件。

{% include dashboard/demo.html demo="feature_lawn_mower_commands" caption="带有割草机命令功能的磁贴卡片。" %}

```yaml
features:
  - type: "lawn-mower-commands"
    commands:
      - start_pause
      - dock
```

{% configuration features %}
type:
  required: true
  description: "`lawn-mower-commands`"
  type: string
commands:
  required: false
  description: 要在卡片上显示的命令列表。该列表可以包含 `start_pause`、`stop` 和 `dock`。如果未设置，则显示实体支持的所有命令。
  type: list
{% endconfiguration %}

## 灯光亮度

用于显示滑块以选择[灯](/home-assistant/integrations/light)亮度的组件。

{% include dashboard/demo.html demo="feature_light_brightness" caption="带有灯光亮度功能的磁贴卡片。" %}

```yaml
features:
  - type: "light-brightness"
```

{% configuration features %}
type:
  required: true
  description: "`light-brightness`"
  type: string
{% endconfiguration %}

## 灯光颜色

用于显示控件以选择[灯](/home-assistant/integrations/light)颜色的组件。

您可以显示色相、饱和度，或两者同时显示。当两者同时显示时，选择控件旁边的小按钮即可在它们之间切换。

{% include dashboard/demo.html demo="feature_light_color" caption="带有灯光颜色功能的磁贴卡片。" %}

```yaml
features:
  - type: "light-color"
    controls: "hue"
```

{% configuration features %}
type:
  required: true
  description: "`light-color`"
  type: string
controls:
  required: false
  description: "要显示的控件。可以是 `hue`、`saturation` 或 `hue_saturation`。"
  type: string
  default: hue
{% endconfiguration %}

## 灯光颜色收藏

用于显示一组按钮以从收藏列表中为[灯](/home-assistant/integrations/light)选择颜色的组件。

您可以在灯光的 {% term "more info dialog" %} 中自定义收藏。该功能会按照收藏的排序顺序显示尽可能多的、能放入可用宽度的收藏。

{% include dashboard/demo.html demo="feature_light_color_favorites" caption="带有灯光颜色收藏功能的磁贴卡片。" %}

```yaml
features:
  - type: "light-color-favorites"
```

{% configuration features %}
type:
  required: true
  description: "`light-color-favorites`"
  type: string
{% endconfiguration %}

## 灯光色温

用于显示滑块以选择[灯](/home-assistant/integrations/light)色温的组件。

{% include dashboard/demo.html demo="feature_light_color_temp" caption="带有灯光色温功能的磁贴卡片。" %}

```yaml
features:
  - type: "light-color-temp"
```

{% configuration features %}
type:
  required: true
  description: "`light-color-temp`"
  type: string
{% endconfiguration %}

## 灯光效果

用于显示下拉菜单以选择[灯](/home-assistant/integrations/light)效果的组件。

{% include dashboard/demo.html demo="feature_light_effect" caption="带有灯光效果功能的磁贴卡片。" %}

```yaml
features:
  - type: "light-effect"
```

{% configuration features %}
type:
  required: true
  description: "`light-effect`"
  type: string
effects:
  required: false
  description: "要在下拉菜单中显示的效果列表。使用它可以筛选或重新排序可用效果。效果名称取决于您的设备，可以在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中实体的 `effect_list` 属性中找到。未指定时，将显示实体支持的所有效果。"
  type: list
{% endconfiguration %}

## 锁命令

用于显示按钮以上锁或解锁[锁](/home-assistant/integrations/lock)的组件。

{% include dashboard/demo.html demo="feature_lock_commands" caption="带有锁命令功能的磁贴卡片。" %}

```yaml
features:
  - type: "lock-commands"
```

{% configuration features %}
type:
  required: true
  description: "`lock-commands`"
  type: string
{% endconfiguration %}

## 锁开门

用于显示按钮以[开门](/home-assistant/integrations/lock)的组件。

{% include dashboard/demo.html demo="feature_lock_open_door" caption="带有锁开门功能的磁贴卡片。" %}

```yaml
features:
  - type: "lock-open-door"
```

{% configuration features %}
type:
  required: true
  description: "`lock-open-door`"
  type: string
{% endconfiguration %}

## 媒体播放器播放控制

用于显示[媒体播放器](/home-assistant/integrations/media_player)播放控件的组件。

{% include dashboard/demo.html demo="feature_media_player_playback" caption="带有媒体播放器播放控制功能的磁贴卡片。" %}

```yaml
features:
  - type: "media-player-playback"
    controls:
      - media_play_pause
      - media_previous_track
      - media_next_track
      - volume_mute
```

{% configuration features %}
type:
  required: true
  description: "`media-player-playback`"
  type: string
controls:
  required: false
  description: "要在卡片上显示的控件列表。该列表可以包含 `turn_on`、`turn_off`、`media_play`、`media_pause`、`media_play_pause`、`media_stop`、`media_previous_track`、`media_next_track`、`volume_down`、`volume_up`、`volume_mute`、`shuffle` 和 `repeat`。未指定时，将根据媒体播放器实体的功能自动确定控件。"
  type: list
{% endconfiguration %}

## 媒体播放器声音模式

用于显示下拉菜单以选择[媒体播放器](/home-assistant/integrations/media_player)声音模式的组件。

{% include dashboard/demo.html demo="feature_media_player_sound_mode" caption="带有媒体播放器声音模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "media-player-sound-mode"
    sound_modes:
      - "movie"
      - "music"
      - "game"
```

{% configuration features %}
type:
  required: true
  description: "`media-player-sound-mode`"
  type: string
sound_modes:
  required: false
  description: "要在下拉菜单中显示的声音模式列表。使用它可以筛选或重新排序可用声音模式。声音模式名称取决于您的设备，可以在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中实体的 `sound_mode_list` 属性中找到。未指定时，将显示所有可用的声音模式。"
  type: list
{% endconfiguration %}

## 媒体播放器音源

用于显示下拉菜单以选择[媒体播放器](/home-assistant/integrations/media_player)音源的组件。

{% include dashboard/demo.html demo="feature_media_player_source" caption="带有媒体播放器音源功能的磁贴卡片。" %}

```yaml
features:
  - type: "media-player-source"
    sources:
      - "TV"
      - "Bluetooth"
      - "Radio"
```

{% configuration features %}
type:
  required: true
  description: "`media-player-source`"
  type: string
sources:
  required: false
  description: "要在下拉菜单中显示的音源列表。使用它可以筛选或重新排序可用音源。音源名称取决于您的设备。未指定时，将显示所有可用的音源。"
  type: list
{% endconfiguration %}

## 媒体播放器音量按钮

用于显示按钮以控制[媒体播放器](/home-assistant/integrations/media_player)音量的组件。

{% include dashboard/demo.html demo="feature_media_player_volume_buttons" caption="带有媒体播放器音量按钮功能的磁贴卡片。" %}

```yaml
features:
  - type: "media-player-volume-buttons"
```

{% configuration features %}
type:
  required: true
  description: "`media-player-volume-buttons`"
  type: string
step:
  required: false
  description: "音量的步进大小。默认为 5%。"
  type: integer
  default: 5
show_mute_button:
  required: false
  description: "显示一个用于静音或取消静音的按钮。"
  type: boolean
  default: true
{% endconfiguration %}

## 媒体播放器音量滑块

用于显示滑块以控制[媒体播放器](/home-assistant/integrations/media_player)音量的组件。

{% include dashboard/demo.html demo="feature_media_player_volume_slider" caption="带有媒体播放器音量滑块功能的磁贴卡片。" %}

```yaml
features:
  - type: "media-player-volume-slider"
```

{% configuration features %}
type:
  required: true
  description: "`media-player-volume-slider`"
  type: string
show_mute_button:
  required: false
  description: "显示一个用于静音或取消静音的按钮。"
  type: boolean
  default: true
{% endconfiguration %}

## 数字输入

用于显示滑块或按钮以设置[数字](/home-assistant/integrations/number)或[数字输入辅助元素](/home-assistant/integrations/input_number)值的组件。

{% include dashboard/demo.html demo="feature_numeric_input" caption="带有数字输入功能的磁贴卡片。" %}

```yaml
features:
  - type: "numeric-input"
    style: "buttons"
```

{% configuration features %}
type:
  required: true
  description: "`numeric-input`"
  type: string
style:
  required: false
  description: "要显示的控件样式。可以是 `buttons` 或 `slider`。"
  type: string
  default: slider
{% endconfiguration %}

## 选择选项

用于显示下拉菜单以选择[选择](/home-assistant/integrations/select)或[下拉选择辅助元素](/home-assistant/integrations/input_select)选项的组件。

{% include dashboard/demo.html demo="feature_select_options" caption="带有选择选项功能的磁贴卡片。" %}

```yaml
features:
  - type: "select-options"
```

{% configuration features %}
type:
  required: true
  description: "`select-options`"
  type: string
style:
  required: false
  description: "选项的显示方式。可以是 `buttons` 或 `dropdown`。"
  type: string
  default: dropdown
options:
  required: false
  description: 要在卡片上显示的选项列表。如果未指定，则显示实体中所有可用的选项。
  type: list
{% endconfiguration %}

## 目标湿度

用于显示滑块或按钮以选择[加湿器](/home-assistant/integrations/humidifier)或[空调（climate）](/home-assistant/integrations/climate)实体目标湿度的组件。

{% include dashboard/demo.html demo="feature_target_humidity" caption="带有目标湿度功能的磁贴卡片。" %}

```yaml
features:
  - type: "target-humidity"
    style: "buttons"
```

{% configuration features %}
type:
  required: true
  description: "`target-humidity`"
  type: string
style:
  required: false
  description: "目标湿度的显示方式。可以是 `buttons` 或 `slider`。"
  type: string
  default: slider
{% endconfiguration %}

## 目标温度

用于显示按钮或滑块以选择[空调（climate）](/home-assistant/integrations/climate)或[热水器](/home-assistant/integrations/water_heater)目标温度的组件。对于具有目标温度范围的空调实体，该功能会为低温和高温目标显示单独的控件。

{% include dashboard/demo.html demo="feature_target_temperature" caption="带有目标温度功能的磁贴卡片，分别使用按钮样式（左）和滑块样式（右）。" %}

```yaml
features:
  - type: "target-temperature"
    style: "slider"
```

{% configuration features %}
type:
  required: true
  description: "`target-temperature`"
  type: string
style:
  required: false
  description: "目标温度的显示方式。可以是 `buttons` 或 `slider`。"
  type: string
  default: buttons
{% endconfiguration %}

## 计时器动作

用于显示按钮以启动、暂停、取消和完成[计时器](/home-assistant/integrations/timer)的组件。仅当动作对计时器当前状态有效时，按钮才会启用。计时器运行时，启动按钮会变为重新启动按钮，它将以计时器上次启动时使用的时长重新启动计时器，而忽略剩余时间。

{% include dashboard/demo.html demo="feature_timer_actions" caption="带有计时器动作功能的磁贴卡片。" %}

```yaml
features:
  - type: "timer-actions"
    actions:
      - start
      - pause
      - cancel
      - finish
```

{% configuration features %}
type:
  required: true
  description: "`timer-actions`"
  type: string
actions:
  required: false
  description: 要在卡片上显示的动作列表。该列表可以包含 `start`、`pause`、`cancel` 和 `finish`。如果未设置，则显示 `start`、`pause` 和 `cancel`。
  type: list
{% endconfiguration %}

## 计时器预设

用于显示[计时器](/home-assistant/integrations/timer)预设时长的组件。选择一个预设将以该时长启动计时器。预设可以显示为一排按钮，也可以显示为下拉菜单。

预设属于计时器实体，并通过选择该实体打开的 {% term "more info dialog" %} 进行管理。然后前往 **Menu** {% icon "mdi:dots-vertical" %} > **Edit presets** 来添加、编辑、删除或重新排序预设。在您添加预设之前，计时器没有任何预设，且列表为空时该组件会被隐藏。

{% include dashboard/demo.html demo="feature_timer_presets" caption="带有计时器预设功能的磁贴卡片。" %}

```yaml
features:
  - type: "timer-presets"
    style: "buttons"
```

{% configuration features %}
type:
  required: true
  description: "`timer-presets`"
  type: string
style:
  required: false
  description: "要显示的控件样式。可以是 `buttons` 或 `dropdown`。"
  type: string
  default: buttons
{% endconfiguration %}

## 开关
显示一个按钮的小部件，用于切换[开关（switch）](/home-assistant/integrations/switch)或[输入布尔值（input boolean）](/home-assistant/integrations/input_boolean)实体的开或关状态。

{% include dashboard/demo.html demo="feature_toggle" caption="带有切换功能的磁贴卡片。" %}

```yaml
features:
  - type: "toggle"
```

{% configuration features %}
type:
  required: true
  description: "`toggle`"
  type: string
{% endconfiguration %}

## 趋势图

显示数字[传感器（sensor）](/home-assistant/integrations/sensor)历史趋势的小部件。

{% include dashboard/demo.html demo="feature_trend_graph" caption="带有趋势图功能的磁贴卡片。" %}

```yaml
features:
  - type: "trend-graph"
    hours_to_show: 24
    detail: true
```

{% configuration features %}
type:
  required: true
  description: "`trend-graph`"
  type: string
hours_to_show:
  required: false
  description: 图表中显示的小时数。最小值为 1 小时。较大的值可能导致渲染延迟，尤其是当所选实体有大量状态变化时。
  type: integer
  default: 24
detail:
  required: false
  description: 在图表中显示更多细节。启用时，每 5 个像素采样一个点。禁用时，每小时采样一个点并使用平均值，以获得更平滑的图表。
  type: boolean
  default: true
{% endconfiguration %}

{% note %}
`hours_to_show` 选项控制图表中显示的历史数据的时间范围。可用的历史数据量取决于记录器（Recorder）的 `purge_keep_days` 设置。默认情况下，记录器会清除超过 10 天的数据。更多信息请参阅[记录器集成文档](/home-assistant/integrations/recorder/#purge_keep_days)。
{% endnote %}

## 更新操作

显示用于安装或跳过[更新（update）](/home-assistant/integrations/update)操作的小部件。

{% include dashboard/demo.html demo="feature_update_actions" caption="带有更新操作功能的磁贴卡片。" %}

```yaml
features:
  - type: "update-actions"
    backup: "ask"
```

{% configuration features %}
type:
  required: true
  description: "`update-actions`"
  type: string
backup:
  required: false
  description: 更新前是否应进行备份。取值可以是 `ask`、`yes` 或 `no`。`ask` 会打开一个对话框，询问是否应进行备份。
  type: list
  default: ask
{% endconfiguration %}

## 吸尘器命令

显示用于控制[吸尘器（vacuum）](/home-assistant/integrations/vacuum)按钮的小部件。

{% include dashboard/demo.html demo="feature_vacuum_commands" caption="带有吸尘器命令功能的磁贴卡片。" %}

```yaml
features:
  - type: "vacuum-commands"
    commands:
      - start_pause
      - stop
      - clean_spot
      - locate
      - return_home
```

{% configuration features %}
type:
  required: true
  description: "`vacuum-commands`"
  type: string
commands:
  required: true
  description: 卡片上显示的命令列表。该列表可以包含 `start_pause`、`stop`、`clean_spot`、`locate` 和 `return_home`。
  type: list
{% endconfiguration %}

## 吸尘器风速

显示用于选择[吸尘器（vacuum）](/home-assistant/integrations/vacuum)风速的下拉列表的小部件。

{% include dashboard/demo.html demo="feature_vacuum_fan_speed" caption="带有吸尘器风速功能的磁贴卡片。" %}

```yaml
features:
  - type: "vacuum-fan-speed"
```

{% configuration features %}
type:
  required: true
  description: "`vacuum-fan-speed`"
  type: string
fan_speeds:
  required: false
  description: "下拉列表中显示的风速列表。使用此选项可以筛选或重新排序可用的风速。风速名称取决于您的设备，可以在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中实体的 `fan_speed_list` 属性中找到。未指定时，将显示所有可用的风速。"
  type: list
{% endconfiguration %}

## 阀门开/关

显示用于打开、关闭或停止[阀门（valve）](/home-assistant/integrations/valve)按钮的小部件。

{% include dashboard/demo.html demo="feature_valve_open_close" caption="带有阀门开/关功能的磁贴卡片。" %}

```yaml
features:
  - type: "valve-open-close"
```

{% configuration features %}
type:
  required: true
  description: "`valve-open-close`"
  type: string
{% endconfiguration %}

## 阀门位置

显示用于控制[阀门（valve）](/home-assistant/integrations/valve)位置的滑块的小部件。

{% include dashboard/demo.html demo="feature_valve_position" caption="带有阀门位置功能的磁贴卡片。" %}

```yaml
features:
  - type: "valve-position"
```

{% configuration features %}
type:
  required: true
  description: "`valve-position`"
  type: string
{% endconfiguration %}

## 阀门常用位置

显示[阀门（valve）](/home-assistant/integrations/valve)常用位置下拉列表的小部件。

您可以在阀门的 {% term "more info dialog" %} 中自定义常用位置。要编辑它们，请长按某个常用位置。

{% include dashboard/demo.html demo="feature_valve_position_favorite" caption="带有阀门常用位置功能的磁贴卡片。" %}

```yaml
features:
  - type: "valve-position-favorite"
```

{% configuration features %}
type:
  required: true
  description: "`valve-position-favorite`"
  type: string
{% endconfiguration %}

## 热水器运行模式

显示用于控制[热水器（water heater）](/home-assistant/integrations/water_heater)运行模式按钮的小部件。

{% include dashboard/demo.html demo="feature_water_heater_operation_modes" caption="带有热水器运行模式功能的磁贴卡片。" %}

```yaml
features:
  - type: "water-heater-operation-modes"
    operation_modes:
      - electric
      - gas
      - heat_pump
      - eco
      - performance
      - high_demand
      - "off"
```

{% configuration features %}
type:
  required: true
  description: "`water-heater-operation-modes`"
  type: string
operation_modes:
  required: false
  description: 卡片上显示的模式列表。该列表可以包含 `electric`、`gas`、`heat_pump`、`eco`、`performance`、`high_demand` 和 `off`。如果未设置，将显示实体支持的所有运行模式。
  type: list
{% endconfiguration %}

## 区域控制

显示用于控制您区域中不同类型实体按钮的小部件。您可以控制特定域（domain）的所有实体，或选择单个实体。

{% include dashboard/demo.html demo="feature_area_controls" caption="带有区域控制功能的区域卡片。" %}

```yaml
features:
  - type: "area-controls"
    controls:
      - light
      - fan
      - switch
      - entity_id: light.kitchen_counter
```

{% configuration features %}
type:
  required: true
  description: "`area-controls`"
  type: string
controls:
  required: false
  description: 卡片上显示的控制项列表。该列表可以包含域名，如 `light`、`fan` 和 `switch`，也可以包含通过 `entity_id` 键指定特定实体的映射，如上面的示例所示。如果未设置，将显示该区域支持的默认控制项集合。
  type: list
{% endconfiguration %}

## 温度预报

显示[天气（weather）](/home-assistant/integrations/weather)实体即将到来的最高和最低温度柱状图的小部件。当预报类型设置为每小时时，将显示填充曲线。默认情况下，柱状图使用温度感知渐变色，最低值使用冷蓝色，最高值使用暖红色。

{% include dashboard/demo.html demo="feature_temperature_forecast" caption="带有温度预报功能的磁贴卡片。" %}

```yaml
features:
  - type: "temperature-forecast"
    forecast_type: daily
    days_to_show: 7
```

{% configuration features %}
type:
  required: true
  description: "`temperature-forecast`"
  type: string
forecast_type:
  required: false
  description: "要显示的预报分辨率。取值可以是 `daily`、`twice_daily` 或 `hourly`。未指定时，将按以下顺序使用实体支持的最佳分辨率：`daily`、`twice_daily`、`hourly`。"
  type: string
days_to_show:
  required: false
  description: "图表中显示的天数。在 `forecast_type` 为 `daily` 或 `twice_daily` 时使用。"
  type: integer
  default: 7
hours_to_show:
  required: false
  description: "图表中显示的小时数。在 `forecast_type` 为 `hourly` 时使用。"
  type: integer
  default: 24
color:
  required: false
  description: "柱状图或曲线使用的颜色。接受任何 Home Assistant 颜色令牌或 CSS 颜色值。未指定时，使用温度感知渐变色。"
  type: string
show_labels:
  required: false
  description: "在图表下方显示天或小时标签。"
  type: boolean
  default: true
{% endconfiguration %}

## 降水预报

显示[天气（weather）](/home-assistant/integrations/weather)实体即将到来的降水柱状图的小部件。您可以选择显示降水量或降水概率。空槽位显示为一个小圆点，以保持时间线易于阅读。

{% include dashboard/demo.html demo="feature_precipitation_forecast" caption="带有降水预报功能的磁贴卡片。" %}

```yaml
features:
  - type: "precipitation-forecast"
    forecast_type: daily
    days_to_show: 7
    precipitation_type: amount
```

{% configuration features %}
type:
  required: true
  description: "`precipitation-forecast`"
  type: string
forecast_type:
  required: false
  description: "要显示的预报分辨率。取值可以是 `daily`、`twice_daily` 或 `hourly`。未指定时，将按以下顺序使用实体支持的最佳分辨率：`daily`、`twice_daily`、`hourly`。"
  type: string
days_to_show:
  required: false
  description: "图表中显示的天数。在 `forecast_type` 为 `daily` 或 `twice_daily` 时使用。"
  type: integer
  default: 7
hours_to_show:
  required: false
  description: "图表中显示的小时数。在 `forecast_type` 为 `hourly` 时使用。"
  type: integer
  default: 24
precipitation_type:
  required: false
  description: "图表上显示的内容。取值可以是 `amount`（显示降水量）或 `probability`（显示降水概率）。"
  type: string
  default: amount
color:
  required: false
  description: "柱状图使用的颜色。接受任何 Home Assistant 颜色令牌或 CSS 颜色值。默认为雨天状态颜色。"
  type: string
show_labels:
  required: false
  description: "在图表下方显示天或小时标签。"
  type: boolean
  default: true
{% endconfiguration %}
