---
title: "设置氛围"
action: lifx.set_mood
domain: lifx
description: "通过以 LIFX 应用的方式应用一个氛围（Mood），为一只或多只 LIFX 灯设置氛围。"
related_actions:
  - lifx.paint_theme
  - lifx.effect_morph
  - lifx.effect_move
  - lifx.effect_stop
---

使用此动作将 LIFX 应用的某个氛围（Mood）应用到一只或多只 LIFX 灯上。氛围是一组命名的颜色，此动作会按照 LIFX 应用的方式将它们布置到每种灯上。灯会保持当前的亮度，因此氛围只会改变房间的颜色，而不会让房间变亮或变暗。

当你在一次调用中针对多只灯时，它们会被视为一个组，就像在 LIFX 应用中一样。单色灯泡会共同分享氛围中的颜色，而不是每只灯随机挑选一种颜色。只有当所有目标灯都处于关闭状态时，才会将它们打开。

如果你想要 Home Assistant 自己的主题布置方式，包括过渡效果以及是否打开灯的选项，请使用[绘制主题](/home-assistant/actions/lifx.paint_theme/)动作。

{% include actions/ui_header.md %}

要从自动化或脚本中应用一个氛围：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Set mood**。
6. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 在 **Mood** 中选择一个值。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Mood:
  description: 要应用的氛围。列表会按类别和名称显示每个氛围，例如 **Moods > Dream**。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lifx.set_mood`。一个基本示例如下：

{% example %}
action: |
  action: lifx.set_mood
  target:
    entity_id: light.living_room
  data:
    mood: dream
{% endexample %}

这会将 `dream` 氛围应用到客厅的灯上。

### YAML 中的选项

{% options_yaml %}
mood:
  description: 要应用的氛围。接受任何[可用主题](/home-assistant/integrations/lifx/#themes)，包括已重命名的主题，此时会应用它所对应的氛围。
  required: true
  type: string
{% endoptions_yaml %}

## 可用氛围

集成所知的每个主题都可以作为氛围应用。LIFX 集成页面的[主题](/home-assistant/integrations/lifx/#themes)部分按类别列出了它们。**Moods** 类别包含 LIFX 应用在 Moods 下显示的那些氛围。

{% include actions/targets.md domain="light" %}

## 需要了解的信息

- 此动作适用于所有 LIFX 彩色灯。仅白色的灯会被跳过。当你按实体针对灯进行操作，而其中没有 LIFX 灯时，动作会失败并显示消息 "The targets of action lifx.set_mood include no LIFX light"。当你针对的某个区域、楼层、设备或标签中不包含 LIFX 灯时，则什么都不会发生，也不会返回错误。
- 氛围总是覆盖整只灯。LIFX Ceiling 或 Mirror 的独立上射灯、下射灯、前灯和后灯实体无法被单独针对：请改为针对灯本身。
- 在多区域和矩阵灯上，**Mood** 选择器会在之后显示该氛围，只要灯仍在显示它。对灯的任何更改（包括亮度更改）都会将其清除。
- 应用氛围会绘制一组静态的颜色，因此通常之后无需停止任何内容。例外情况是灯已经在运行动画化氛围的效果，就像 LIFX 应用那样：
  - 在运行[移动效果](/home-assistant/actions/lifx.effect_move/)的多区域灯上，氛围会被绘制，并且移动效果会继续使用它，以 LIFX 应用的速度向前移动。在移动效果运行期间，**Mood** 选择器显示为未知。
  - 在运行[变形效果](/home-assistant/actions/lifx.effect_morph/)的矩阵灯上，氛围会按照 LIFX 应用的方式进行动画化，并且 **Mood** 选择器会显示该氛围。
  - 要停止动画，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时在客厅应用氛围

当太阳落山时，将 `warming` 氛围应用到客厅的灯上，让房间在保持现有亮度的情况下切换到夜晚的外观。

- **触发器**：日落
- **动作**：Set mood
  - **目标**：客厅（`light.living_room`）
  - **Mood**：Moods > Warming

{% example %}
automation: |
  alias: "Apply a warm Mood in the living room at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.set_mood
      target:
        entity_id: light.living_room
      data:
        mood: warming
{% endexample %}

### 自动化：就寝时让卧室安静下来

在 21:30，将 `sleepy` 氛围应用到卧室中的所有 LIFX 灯。床头灯泡和灯带被视为一个组，因此灯泡会共同分享氛围中的颜色，而不是每只灯都显示相同的颜色。

- **触发器**：时间
  - **At**：21:30
- **动作**：Set mood
  - **目标**：卧室区域
  - **Mood**：Moods > Sleepy

{% example %}
automation: |
  alias: "Apply a sleepy Mood in the bedroom at bedtime"
  triggers:
    - trigger: time
      at: "21:30:00"
  actions:
    - action: lifx.set_mood
      target:
        area_id: bedroom
      data:
        mood: sleepy
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
