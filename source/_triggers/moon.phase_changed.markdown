---
title: "月相变化"
trigger: moon.phase_changed
domain: moon
description: "当月亮进入新月相时触发。"
---

**月相变化**触发器在月亮进入新月相时触发，例如从盈凸月变为满月。Home Assistant 根据日期计算月相，因此该触发器不需要账户、不需要互联网连接，也不需要位置信息。

可以用它来让家中跟随农历月的节奏，例如在满月之夜发送通知、在每次新月时播放一个场景，或在上弦月时启动园艺例程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**月相变化**。
5. 在**月相**下，保持**任意**以在每次月相变化时触发，或选择单一月相，仅在月亮进入该月相时触发。
6. 选择**保存**。

### 界面中的选项

{% options_ui %}
Phase:
  description: |
    哪种月相变化会触发该触发器：

    - **任意**：每次月亮进入新月相时触发。这是默认值。
    - 特定月相，例如**满月**或**新月**：仅在月亮进入该月相时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `moon.phase_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: moon.phase_changed
{% endexample %}

这会在每次月相变化时触发。要在单一月相时触发，请添加 `phase` 选项：

{% example %}
trigger: |
  trigger: moon.phase_changed
  options:
    phase: full_moon
{% endexample %}

### YAML 中的选项

{% options_yaml %}
phase:
  description: >
    将触发器限制为单一月相。接受 `any`（每次月相变化）或 `new_moon`、`waxing_crescent`、`first_quarter`、`waxing_gibbous`、`full_moon`、`waning_gibbous`、`last_quarter`、`waning_crescent` 之一。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.phase`：新月相，例如 `full_moon`。
- `trigger.previous_phase`：上一个月相，例如 `waxing_gibbous`。

此触发器不包含 `trigger.entity_id`、`trigger.from_state` 或 `trigger.to_state`。有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 需要了解的信息

- 此触发器不使用目标。它跟随月相变化，而月相在地球上任何地方都相同，因此不依赖于你的[家庭位置](/home-assistant/docs/configuration/basic/)。
- 月相基于日期计算，因此该触发器最多每天触发一次，即月相变化时。
- 选择了特定月相时，触发器在月亮进入该月相的那一刻触发，而不是在月亮停留在该月相的整个期间触发。要检查月亮当前是否处于某个月相，请改用针对 `sensor.moon` 的[状态条件](/home-assistant/conditions/state/)。

{% include triggers/try_it.md %}

对于此触发器，没有可以更改的目标实体。要测试它，请等待下一次月相变化，或者在构建自动化的其余部分时，临时切换到一个你可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：满月时运行场景

当月亮变满时，激活客厅中的月光场景。

- **触发器**：月相变化
  - **月相**：满月
- **动作**：激活场景
  - **目标**：满月场景

{% details "满月场景的 YAML 示例" %}

{% example %}
automation: |
  alias: "Full moon scene"
  triggers:
    - trigger: moon.phase_changed
      options:
        phase: full_moon
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.full_moon
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
