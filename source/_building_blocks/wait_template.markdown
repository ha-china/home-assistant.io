---
title: "等待模板"
building_block: wait_template
category: waiting
description: "暂停自动化或脚本，直到模板为真，可设置超时时间。"
related_building_blocks:
  - wait_for_trigger
  - delay
---

**等待模板**构建块会暂停自动化或脚本，直到模板为真。如果等待开始时模板已经为真，则后续步骤会立即运行。当后续步骤只应在某个事物处于特定状态时才运行，例如媒体播放器已停止时，可以使用它。

## 在用户界面中使用此构建块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往**脚本**标签页并选择该脚本。
2. 在自动化的**然后执行**部分，或脚本的**序列**部分，选择**添加动作**。
3. 选择**构建块**，然后选择**等待模板**。
4. 在**等待模板**中，输入要等待的模板，例如 `{{ is_state('media_player.living_room', 'idle') }}`。
5. 可选：在**超时**中，输入最长等待时间。
6. 可选：若要在超时结束时停止自动化或脚本，请关闭**超时后继续**。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Wait template:
  description: 要等待的模板。一旦模板为真，等待即结束。
  required: true
Timeout:
  description: 最长等待时间。如果留空，自动化或脚本将一直等待直到模板为真。
  required: false
Continue on timeout:
  description: 如果开启，即使模板不为真，超时结束后也会运行后续步骤。如果关闭，自动化或脚本将停止。默认开启。
  required: false
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `wait_template`：

{% example %}
action: |
  alias: "Wait until media player is stopped"
  wait_template: "{{ is_state('media_player.living_room', 'idle') }}"
{% endexample %}

<a id="wait-timeout"></a>

要最多等待 1 分钟，请添加 `timeout`：

{% example %}
action: |
  wait_template: "{{ is_state('binary_sensor.entrance', 'on') }}"
  timeout: "00:01:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
wait_template:
  description: 要等待的模板。一旦模板为真，等待即结束。
  required: true
  type: template
timeout:
  description: 最长等待时间。使用与[等待一段时间（delay）](/home-assistant/building-blocks/delay/)相同的格式，包括模板。
  required: false
  type: [string, integer, float, map, template]
continue_on_timeout:
  description: 如果为 `true`，超时结束后会运行后续步骤。如果为 `false`，自动化或脚本将停止。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

### 等待变量

等待结束后（无论是模板为真还是超时结束），`wait` 变量会显示结果：

- `wait.completed`：如果模板变为真，则为 `true`；如果超时先结束，则为 `false`。
- `wait.remaining`：超时的剩余时间（以秒为单位），如果未设置超时，则为 `none`。

## 了解更多

- 如果等待开始时模板已经为真，后续步骤会立即运行。要等待等待开始之后发生的变化，请使用[**等待触发器**](/home-assistant/building-blocks/wait_for_trigger/)。有关此区别的更多信息，请参阅[条件检查当前状态](/home-assistant/docs/automation/how-automations-react-to-changes/#conditions-check-the-current-state)。
- 每当模板引用的实体状态发生变化时，都会重新检查模板。如果模板使用了 [`now()`](/home-assistant/template-functions/now/)，则每分钟开始时也会检查一次。
- **超时后继续**默认开启。要检查模板是否变为真，请使用 `wait.completed`。
- 重启 Home Assistant 会停止正在等待的自动化和脚本。重启后它们不会继续运行。

## 示例

### 脚本：根据门是否打开采取不同的动作

此脚本最多等待 10 秒让门打开，然后使用 `wait.completed` 来决定要做什么。

{% details "YAML example" %}

{% example %}
script: |
  sequence:
    - wait_template: "{{ is_state('binary_sensor.door', 'on') }}"
      timeout: 10
    - if:
        - "{{ not wait.completed }}"
      then:
        - action: script.door_did_not_open
      else:
        - action: script.turn_on
          target:
            entity_id:
              - script.door_did_open
              - script.play_fanfare
{% endexample %}

{% enddetails %}

有关将**等待模板**和**等待触发器**结合使用并为两者设置一个超时的示例，请参阅[脚本：总共等待 10 秒](/home-assistant/building-blocks/wait_for_trigger/#script-wait-a-total-of-10-seconds)。
