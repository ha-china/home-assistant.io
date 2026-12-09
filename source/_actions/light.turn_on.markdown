---
title: "打开灯光"
action: light.turn_on
domain: light
description: "打开灯光。可选择设置亮度、颜色、色温、效果或过渡时间。"
since: "0.7"
related_actions:
  - light.turn_off
  - light.toggle
---

**打开灯光** 动作会打开灯光。你可以直接将其打开，也可以进一步同时设置亮度、颜色、色温或效果。

此动作适用于 Home Assistant 中的任何灯光{% term entity %}，无论是单个灯泡、一组灯光还是智能灯具。如果灯光已经打开，调用该动作会在不先闪烁关闭的情况下更新其属性（例如亮度或颜色）。

{% include actions/ui_header.md %}

要从自动化或脚本中打开灯光：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新的自动化或脚本。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **打开灯光**。
6. 在 **目标** 下，选择要打开的对象：
    - 要打开特定灯光，请选择实体。
    - 要打开房间内的所有灯光，请选择区域。
    - 要打开楼层上的所有灯光，请选择楼层。
    - 要打开共享标签的灯光，请选择标签。
7. _可选_：设置 **过渡**、**颜色**、**色温**、**亮度**、**亮度步进** 或 **效果**。
   - 某些选项仅在所选灯光支持时才会显示。
8. _可选_：如需其他颜色格式、精确的亮度值、白光模式、配置文件或闪烁，请打开 **附加选项**。
9. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Transition:
  description: 达到下一状态所需的时间，以秒为单位。使用此项可实现平滑淡入淡出，而不是立即切换。
  required: false
Color:
  description: 灯光的颜色。从颜色选择器中选取。
  required: false
Color temperature:
  description: 暖白或冷白，以开尔文为单位。数值越低越暖（更偏黄），数值越高越冷（更偏蓝）。
  required: false
Brightness:
  description: 灯光应有的亮度，从 0%（关闭）到 100%（最亮）。
  required: false
Brightness step:
  description: 按百分比更改当前亮度。使用正数使灯光更亮，或使用负数使其变暗。
  required: false
Effect:
  description: 要播放的灯光效果，例如颜色循环或烛光闪烁。可用的效果取决于灯光。
  required: false
RGBW-color:
  description: 在 **附加选项** 下。RGBW 格式的颜色，红、绿、蓝和白值从 0 到 255。
  required: false
RGBWW-color:
  description: 在 **附加选项** 下。RGBWW 格式的颜色，红、绿、蓝、冷白和暖白值从 0 到 255。
  required: false
Color name:
  description: 在 **附加选项** 下。按名称指定的颜色，例如 **红色** 或 **蓝绿色**。
  required: false
Hue/Sat color:
  description: 在 **附加选项** 下。以色相（0 到 360）和饱和度（0 到 100）表示的颜色。
  required: false
XY-color:
  description: 在 **附加选项** 下。以 X 和 Y 坐标表示的颜色，每个坐标值为 0 到 1 之间的小数。
  required: false
Brightness value:
  description: 在 **附加选项** 下。灯光应有的亮度，范围为 0（关闭）到 255（最亮）。
  required: false
Brightness step value:
  description: 在 **附加选项** 下。按 0 到 255 范围内的数值更改当前亮度。使用正数使灯光更亮，或使用负数使其变暗。
  required: false
White:
  description: 在 **附加选项** 下。将灯光切换到白光模式。
  required: false
Profile:
  description: 在 **附加选项** 下。要应用的灯光配置文件的名称。配置文件将亮度和颜色组合在一个名称下。
  required: false
Flash:
  description: 在 **附加选项** 下。请求灯光短暂闪烁，可选择短闪或长闪。可用作视觉通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `light.turn_on`。基本示例如下：

{% example %}
action: |
  action: light.turn_on
  target:
    entity_id: light.kitchen
{% endexample %}

这将以之前的亮度和颜色打开 `light.kitchen`。

### YAML 中的选项

{% options_yaml %}
transition:
  description: >
    达到下一状态所需的时间，以秒为单位。使用此项可实现平滑淡入淡出，而不是立即切换。
  required: false
  type: integer
brightness:
  description: >
    表示亮度的数字，其中 0 关闭灯光，1 为最小亮度，255 为最大亮度。
  required: false
  type: integer
brightness_pct:
  description: >
    表示满亮度百分比的数字，其中 0 关闭灯光，1 为最小亮度，100 为最大亮度。
  required: false
  type: integer
color_name:
  description: >
    人类可读的颜色名称，例如 `warm_white`、`tomato` 或 `cornflowerblue`。
  required: false
  type: string
color_temp_kelvin:
  description: >
    以开尔文为单位的色温。数值越低越暖（更偏黄），数值越高越冷（更偏蓝）。
  required: false
  type: integer
rgb_color:
  description: >
    RGB 格式的颜色。由三个 0 到 255 之间的整数组成的列表，分别表示红、绿和蓝的值。
  required: false
  type: list
hs_color:
  description: >
    以色相/饱和度格式表示的颜色。由两个整数组成的列表，其中色相为 0 到 360，饱和度为 0 到 100。
  required: false
  type: list
xy_color:
  description: >
    以 XY 格式表示的颜色。由两个 0 到 1 之间的小数组成的列表。
  required: false
  type: list
effect:
  description: >
    要应用的灯光效果。可用的效果取决于具体的灯光。
  required: false
  type: string
flash:
  description: >
    指示灯光短暂闪烁。接受 `short` 或 `long`。
  required: false
  type: string
profile:
  description: >
    要应用的灯光配置文件的名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- **打开灯光** 动作适用于任何灯光{% term entity %}，例如灯泡、灯组、灯具或灯带。
- 如果灯光已经打开，调用该动作会在不先闪烁关闭的情况下更新其属性（亮度、颜色）。
- 并非每种灯光都支持每个字段。仅支持调光的灯泡会忽略颜色字段，而仅支持颜色的灯光会忽略色温。Home Assistant 会静默跳过设备无法处理的字段。
- 要逆转此动作，请使用[关闭灯光](/home-assistant/actions/light.turn_off/)。要通过单次调用在开与关之间切换灯光，请使用[切换灯光](/home-assistant/actions/light.toggle/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：设置舒适的暖白色调

当你在傍晚开始放松时，将厨房灯调暗至暖白色调。

- **动作**：打开灯光
  - **目标**：厨房灯
  - **亮度**：`80`%
  - **颜色名称**：暖白色

{% details "舒适暖白场景的 YAML 示例" %}

{% example %}
action: |
  action: light.turn_on
  target:
    entity_id: light.kitchen
  data:
    brightness_pct: 80
    color_name: warm_white
{% endexample %}

{% enddetails %}

### 动作：在十秒内逐渐点亮卧室灯

较长的过渡时间是一种温和的唤醒方式。与其让灯光瞬间亮起，不如让它缓慢淡入。

- **动作**：打开灯光
  - **目标**：卧室灯
  - **过渡**：`10` 秒
  - **亮度**：`100`%

{% details "日出式淡入的 YAML 示例" %}

{% example %}
action: |
  action: light.turn_on
  target:
    entity_id: light.bedroom
  data:
    brightness_pct: 100
    transition: 10
{% endexample %}

{% enddetails %}

### 动作：打开房间内的所有灯光

将目标设为一个区域而不是特定实体，Home Assistant 会将其解析为房间内的每一盏灯。

- **动作**：打开灯光
  - **目标**：客厅
  - **亮度**：`60`%

{% details "打开房间内所有灯光的 YAML 示例" %}

{% example %}
action: |
  action: light.turn_on
  target:
    area_id: living_room
  data:
    brightness_pct: 60
{% endexample %}

{% enddetails %}

### 自动化：日落时的门廊灯

在太阳落山时以暖白色调打开门廊灯，迎接傍晚的到来。既温馨宜人，又不必让灯光以全功率运行。

- **触发器**：日落
- **动作**：打开灯光
  - **目标**：门廊灯
  - **颜色**：warm_white
  - **亮度**：`60`%
  - **颜色名称**：暖白色

{% details "日落门廊灯自动化的 YAML 示例" %}

{% example %}
automation: |
  alias: "Porch light at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
      data:
        brightness_pct: 60
        color_name: warm_white
{% endexample %}

{% enddetails %}

### 自动化：温和的工作日唤醒

在工作日早上 7 点，用十秒钟逐渐点亮卧室灯。比起猛然亮起，这是更温和的开启一天的方式。

- **触发器**：时间：07:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：打开灯光
  - **目标**：卧室灯
  - **过渡**：`10` 秒
  - **亮度**：`100`%

{% details "工作日日出闹钟的 YAML 示例" %}

{% example %}
automation: |
  alias: "Gentle weekday wake-up"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
      data:
        brightness_pct: 100
        transition: 10
{% endexample %}

{% enddetails %}

### 自动化：回家照明

当天黑后你到家时，以舒适的亮度打开客厅内的所有灯光，让房子迎接你，而不是让你摸黑找开关。

- **触发器**：状态改变
  - **实体**：Paulus 人员
  - **变为**：在家
- **条件**：太阳已落山
- **动作**：打开灯光
  - **目标**：客厅
  - **亮度**：`60`%

{% details "回家照明的 YAML 示例" %}

{% example %}
automation: |
  alias: "Welcome home lighting"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        area_id: living_room
      data:
        brightness_pct: 60
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
