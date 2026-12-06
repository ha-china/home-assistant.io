---
title: "Toggle light"
action: light.toggle
domain: light
description: "Flip a light between on and off. If it's off, it turns on. If it's on, it turns off."
since: "0.7"
related_actions:
  - light.turn_on
  - light.turn_off
---
**切换灯**动作会将灯切换到相反的状态。如果灯是关闭的，它就会打开；如果灯是打开的，它就会关闭。如果您希望用一个按钮或运动传感器来循环切换灯，而无需知道灯当前处于什么状态，那么这个动作会非常实用。

当**切换灯**打开灯时，您还可以同时设置亮度、颜色、色温或过渡，就像使用**打开灯**时一样。当**切换灯**关闭灯时，这些选项将被忽略。

{% include actions/ui_header.md %}

要在自动化或脚本中切换灯：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当……时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**切换灯**。
6. 在**目标**下，选择要切换的对象：
    - 要切换特定的灯，请选择相应的实体。
    - 要切换一个房间里的所有灯，请选择区域。
    - 要切换一个楼层上的所有灯，请选择楼层。
    - 要切换共享同一标签的灯，请选择标签。
7. _可选_：设置**过渡**、**颜色**、**色温**、**亮度**或**效果**。这些选项在灯打开时生效。
   - 部分选项只有在所选灯支持时才会显示。
8. _可选_：如需设置其他颜色格式、精确的亮度值、白色模式、配置文件或闪烁，请打开**附加选项**。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Transition:
  description: 灯达到新状态所需的时间（以秒为单位）。使用此选项可实现平滑渐变，而不是立即切换。
  required: false
Color:
  description: 切换打开灯时灯的颜色。请从颜色选择器中选取。
  required: false
Color temperature:
  description: 切换打开灯时的暖白或冷白光，以开尔文为单位。数值越低越暖（偏黄），数值越高越冷（偏蓝）。
  required: false
Brightness:
  description: 切换打开灯时灯的亮度，范围从 0%（关闭）到 100%（最亮）。
  required: false
Effect:
  description: 切换打开灯时播放的灯光效果，例如颜色循环或烛光闪烁。可用效果取决于灯本身。
  required: false
RGBW-color:
  description: 位于**附加选项**下。RGBW 格式的颜色，红、绿、蓝、白四个数值的取值范围均为 0 到 255。
  required: false
RGBWW-color:
  description: 位于**附加选项**下。RGBWW 格式的颜色，红、绿、蓝、冷白、暖白五个数值的取值范围均为 0 到 255。
  required: false
Color name:
  description: 位于**附加选项**下。以名称表示的颜色，例如**红色**或**绿松石色**。
  required: false
Hue/Sat color:
  description: 位于**附加选项**下。以色相（0 到 360）和饱和度（0 到 100）表示的颜色。
  required: false
XY-color:
  description: 位于**附加选项**下。以 X 和 Y 坐标表示的颜色，每个坐标均为 0 到 1 之间的小数。
  required: false
Brightness value:
  description: 位于**附加选项**下。切换打开灯时灯的亮度，范围从 0（关闭）到 255（最亮）。
  required: false
White:
  description: 位于**附加选项**下。将灯切换到白色模式。
  required: false
Profile:
  description: 位于**附加选项**下。切换打开灯时要应用的灯光配置文件的名称。
  required: false
Flash:
  description: 位于**附加选项**下。让灯短暂闪烁，可选短闪或长闪。可用作视觉通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `light.toggle`。基本示例如下：

{% example %}
action: |
  action: light.toggle
  target:
    entity_id: light.hallway
{% endexample %}

这会将 `light.hallway` 切换到相反的状态。

### YAML 中的选项

{% options_yaml %}
transition:
  description: >
    达到下一个状态所需的时间（以秒为单位）。使用此选项可实现平滑渐变，而不是立即切换。
  required: false
  type: integer
brightness:
  description: >
    表示灯打开时亮度的数值，其中 0 为关闭，1 为最小亮度，255 为最大亮度。
  required: false
  type: integer
brightness_pct:
  description: >
    灯打开时满亮度的百分比，其中 0 为关闭，1 为最小亮度，100 为最大亮度。
  required: false
  type: integer
color_name:
  description: >
    灯打开时要应用的人类可读颜色名称，例如 `warm_white`、`tomato` 或 `cornflowerblue`。
  required: false
  type: string
color_temp_kelvin:
  description: >
    灯打开时要应用的色温（以开尔文为单位）。数值越低越暖（偏黄），数值越高越冷（偏蓝）。
  required: false
  type: integer
rgb_color:
  description: >
    灯打开时要应用的 RGB 格式颜色。由三个 0 到 255 之间的整数组成的列表，分别代表红、绿、蓝。
  required: false
  type: list
hs_color:
  description: >
    灯打开时要应用的色相/饱和度格式颜色。由两个整数组成的列表，其中色相为 0 到 360，饱和度为 0 到 100。
  required: false
  type: list
xy_color:
  description: >
    灯打开时要应用的 XY 格式颜色。由两个 0 到 1 之间的小数组成的列表。
  required: false
  type: list
effect:
  description: >
    灯打开时要应用的灯光效果。可用效果取决于具体的灯。
  required: false
  type: string
flash:
  description: >
    让灯短暂闪烁。接受 `short` 或 `long`。
  required: false
  type: string
profile:
  description: >
    灯打开时要应用的灯光配置文件的名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示
- **切换灯** 动作适用于任何灯 {% term entity %}，例如灯泡、灯组、灯具或灯带。
- 当 **切换灯** 打开一盏灯时，您设置的所有亮度、颜色或过渡选项都会被应用。当它关闭一盏灯时，这些选项会被忽略。
- 如果对一组灯使用 **切换灯**，组中的每盏灯都会各自翻转自己的状态。有些灯可能打开，而另一些灯则关闭。要将一组灯作为一个整体处理，请先创建一个专用的[灯组](/integrations/group/)。
- 如果您已经知道想要的状态，请改用[打开灯](/actions/light.turn_on/)或[关闭灯](/actions/light.turn_off/)。它们能在自动化名称中更清晰地表达意图。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：单击按钮切换走廊灯

将物理按钮或仪表盘磁贴连接到单个切换动作，使其像电灯开关一样工作。

- **动作**：切换灯
  - **目标**：走廊灯

{% details "YAML example for a one-button hallway toggle" %}

{% example %}
action: |
  action: light.toggle
  target:
    entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 动作：将厨房灯切换为暖白色调

当切换动作打开厨房灯时，让它以昏暗而温暖的光线亮起，而不是全亮度。

- **动作**：切换灯
  - **目标**：厨房灯
  - **亮度**：`40`%
  - **颜色名称**：暖白色

{% details "YAML example for a warm toggle" %}

{% example %}
action: |
  action: light.toggle
  target:
    entity_id: light.kitchen
  data:
    brightness_pct: 40
    color_name: warm_white
{% endexample %}

{% enddetails %}

### 自动化：用物理按钮切换走廊灯

在墙上安装一个智能按钮，每次按下时切换走廊灯。这是在没有开关的地方添加电灯开关的好方法。

- **触发器**：设备：按钮按下
- **动作**：切换灯
  - **目标**：走廊灯

{% details "YAML example for a button-driven hallway toggle" %}

{% example %}
automation: |
  alias: "Hallway button toggle"
  triggers:
    - trigger: state
      entity_id: event.hallway_button
    - trigger: event
      event_type: zha_event
      event_data:
        device_ieee: "00:11:22:33:44:55:66:77"
        command: "single"
  actions:
    - action: light.toggle
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：检测到移动时切换浴室灯

当浴室移动传感器触发时，切换灯。下一个移动事件会将其切换回来，因此您也可以使用同一个自动化在离开时关灯。

- **触发器**：状态改变
  - **实体**：浴室移动传感器
  - **到**：检测到
- **动作**：切换灯
  - **目标**：浴室灯

{% details "YAML example for toggling the bathroom light on motion" %}

{% example %}
automation: |
  alias: "Toggle bathroom light on motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_motion
      to: "on"
  actions:
    - action: light.toggle
      target:
        entity_id: light.bathroom
{% endexample %}

{% enddetails %}

### 自动化：储藏室门打开时切换储藏室灯

当储藏室门打开时，切换灯。关上门后，同一个触发器会在下一次触发时将灯重新关闭。

- **触发器**：状态改变
  - **实体**：储藏室门传感器
  - **到**：打开
- **动作**：切换灯
  - **目标**：储藏室灯

{% details "YAML example for a pantry door toggle" %}

{% example %}
automation: |
  alias: "Toggle pantry light on door"
  triggers:
    - trigger: state
      entity_id: binary_sensor.pantry_door
      to: "on"
  actions:
    - action: light.toggle
      target:
        entity_id: light.pantry
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
