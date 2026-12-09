---
title: "绘制主题"
action: lifx.paint_theme
domain: lifx
description: "在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。"
related_actions:
  - lifx.effect_morph
  - lifx.effect_move
  - lifx.set_state
  - lifx.effect_stop
---

使用此动作可在一步中向一个或多个 LIFX 灯绘制一组颜色。你可以选择一种[预定义主题](/home-assistant/integrations/lifx/#themes)，或提供你自己包含 2 到 16 种颜色的调色板。与效果动作不同，它会绘制静态的颜色排列，灯光会保持该排列，直到其他操作改变它们。

这非常适合营造房间氛围、为节日装饰，或让一组灯光呈现协调的外观，而无需为每盏灯单独选择颜色。具有多个区域的灯，例如 LIFX Z、Lightstrip、Beam、Tile 和 Candle，最能展现主题，因为颜色会分布到灯光的各个区域。

{% include actions/ui_header.md %}

要从自动化或脚本绘制主题：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX：绘制主题**。
6. 选择要控制的对象。在 **按目标**（参见[目标](#targets)）下，选择 LIFX 灯光所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 在 **主题** 中选择一个值，或在 **调色板** 中填入你自己的颜色。使用 **过渡** 控制变化所需的时间。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
调色板:
  description: 你自己提供的 2 到 16 种颜色列表，用于绘制到目标灯光上，每种颜色均以色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。请使用此项代替主题，而不要与主题同时使用。
  required: false
主题:
  description: 要绘制的预定义颜色主题。请使用此项代替调色板，而不要与调色板同时使用。默认为 `exciting`。
  required: false
过渡:
  description: 变化所需的时间，以秒为单位。接受 0 到 3600 之间的整数，默认为 1。
  required: false
打开电源:
  description: 在绘制主题之前打开灯光。默认开启。关闭此项可让已经关闭的灯光保持原状。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `lifx.paint_theme`。基本示例如下：

{% example %}
action: |
  action: lifx.paint_theme
  target:
    entity_id: light.living_room
  data:
    theme: halloween
    transition: 2
{% endexample %}

这会在两秒内将 `halloween` 主题绘制到客厅灯光上。

### YAML 中的选项

{% options_yaml %}
palette:
  description: 你自己提供的 2 到 16 种颜色列表，用于绘制到目标灯光上，每种颜色均以色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。不能与主题组合使用。
  required: false
  type: list
theme:
  description: 要绘制的预定义颜色主题。不能与调色板组合使用。如果两者都未提供，则使用 `exciting` 主题。
  required: false
  type: string
  default: exciting
transition:
  description: 变化所需的时间，以秒为单位。接受 0 到 3600 之间的整数。
  required: false
  type: integer
  default: 1
power_on:
  description: 在绘制主题之前打开灯光。设置为 `false` 可让已经关闭的灯光保持原状。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

## 可用主题

LIFX 集成页面的[主题](/home-assistant/integrations/lifx/#themes)部分按类别列出了所有主题，以及已重命名和已停用的主题及其替代项。

{% include actions/targets.md domain="light" %}

## 须知

- 此动作适用于所有 LIFX 灯，而不仅仅是支持固件效果的灯。当你按实体定位灯光且其中没有 LIFX 灯时，该动作会失败并显示消息 "The targets of action lifx.paint_theme include no LIFX light"。当你定位的区域、楼层、设备或标签中不包含 LIFX 灯时，不会发生任何事，也不会返回错误。
- **调色板** 和 **主题** 互斥。同时设置两者会被拒绝。如果两者都未设置，则使用 `exciting` 主题。
- 每个调色板颜色都是一个包含四个数字的列表，顺序为色相、饱和度、亮度、Kelvin。调色板至少需要 2 种、最多 16 种颜色。饱和度或亮度小于等于 1 时会被视为小数比例，因此 `0.5` 和 `50` 都表示 50%，而 `1` 表示 100%，不是 1%。
- 绘制主题不是动画，因此之后没有需要停止的内容。要首先清除正在运行的固件效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)动作。
- 每次绘制都会随机排列颜色，即使你再次绘制同一主题也是如此。如果你使用较长的过渡反复重绘同一主题，灯光会缓慢地从一个排列漂移到下一个排列，看起来像在播放动画。颜色发送后该动作会立即返回，因此请等待过渡完成后再进行下一次绘制。有关示例，请参阅[傍晚时让主题缓慢漂移](#automation-slowly-drift-through-a-theme-in-the-evening)。
- 在多区域和矩阵灯上，只要灯光仍显示该主题，**主题**选择器就会显示此动作绘制的主题。自定义调色板会使其显示为未知。
- 相同的主题也可在[移动效果](/home-assistant/actions/lifx.effect_move/)和[变形效果](/home-assistant/actions/lifx.effect_morph/)中使用，并可从设备页面上的主题选择器中使用。要像 LIFX 应用那样布置主题，请使用[设置氛围](/home-assistant/actions/lifx.set_mood/)动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时在客厅绘制暖色主题

日落时，让客厅灯光在十秒内逐渐过渡到 `warming` 主题，使房间自行切换到夜晚氛围。

- **触发器**：日落
- **动作**：LIFX：绘制主题
  - **目标**：客厅（`light.living_room`）
  - **主题**：Warming
  - **过渡**：`10` 秒

{% example %}
automation: |
  alias: "Paint a warm theme in the living room at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.paint_theme
      target:
        entity_id: light.living_room
      data:
        theme: warming
        transition: 10
{% endexample %}

### 自动化：用自定义调色板欢迎某人回家

当有人到家时，在走廊灯光上绘制你自己提供的双色调色板，并向你的手机发送通知。

- **触发器**：进入地理位置区域
  - **目标**：我
  - **地理位置区域**：家
- **动作**：LIFX：绘制主题
  - **目标**：走廊（`light.hallway`）
  - **调色板**：`[[30, 70, 80, 3000], [200, 60, 60, 4000]]`
  - **过渡**：`3` 秒
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% example %}
automation: |
  alias: "Welcome home lighting in the hallway"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: lifx.paint_theme
      target:
        entity_id: light.hallway
      data:
        palette:
          - [30, 70, 80, 3000]
          - [200, 60, 60, 4000]
        transition: 3
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Welcome home. The hallway lights are on.
{% endexample %}

### 自动化：傍晚时让主题缓慢漂移

日落时，每隔一分钟在客厅灯带上重绘 `tranquil` 主题，并使用一分钟的过渡，直到灯带被关闭。每次绘制都会以不同方式排列颜色，因此灯带会缓慢地从一个排列漂移到下一个排列。

- **触发器**：日落
- **动作**：在灯带开启期间重复
  - **动作**：绘制主题
    - **目标**：客厅灯带（`light.living_room_strip`）
    - **主题**：tranquil
    - **过渡**：60
  - **动作**：延迟 60 秒

{% example %}
automation: |
  alias: "Drift through a theme on the living room strip"
  triggers:
    - trigger: sun.sunset
  actions:
    - repeat:
        while:
          - condition: state
            entity_id: light.living_room_strip
            state: "on"
        sequence:
          - action: lifx.paint_theme
            target:
              entity_id: light.living_room_strip
            data:
              theme: tranquil
              transition: 60
              power_on: false
          - delay:
              seconds: 60
{% endexample %}

将**打开电源**设置为 `false` 意味着在有人关闭灯带后，循环不会再将灯带打开，而下一次检查会结束循环。

{% include actions/stuck.md %}

{% include actions/related.md %}
