---
title: 设置门铃与门铃的配对
action: unifiprotect.set_chime_paired_doorbells
domain: unifiprotect
description: "将一个或多个门铃与 UniFi Protect 智能门铃配对。"
---

通过此动作，您可以选择哪些门铃会触发 UniFi Protect 智能门铃。先选择门铃，然后选择要与它配对的门铃。

门铃列表会替换之前的配对设置。如果将门铃留空，则所有门铃都会与该门铃解除配对。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **UniFi Protect: Set chime paired doorbells**。
6. 在 **门铃** 字段中，选择门铃设备。
7. 在 **门铃** 字段中，选择要与门铃配对的门铃。留空则解除所有门铃的配对。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Chime:
  description: 要与门铃配对或解除配对的门铃设备。
Doorbells:
  description: 要与门铃配对的门铃。留空则解除所有门铃与该门铃的配对。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifiprotect.set_chime_paired_doorbells`。基本示例如下：

{% example %}
action: |
  action: unifiprotect.set_chime_paired_doorbells
  data:
    device_id: 1234567890abcdef1234567890abcdef
    doorbells:
      entity_id: event.front_doorbell_doorbell
{% endexample %}

这会将前门门铃与所选门铃配对。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要与门铃配对或解除配对的门铃设备的 ID。
  required: true
  type: string
doorbells:
  description: >
    用于选择要与门铃配对的门铃的目标。您可以传入 `entity_id`、`device_id` 或 `area_id`。省略此项则解除所有门铃的配对。
  required: false
  type: map
{% endoptions_yaml %}

## 了解更多

- 您选择的门铃会替换当前的配对。未选择的门铃将被解除配对。
- 将门铃留空会解除所有门铃与该门铃的配对。
- 通过门铃事件实体（`event.*_doorbell`）选择门铃。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间静音门铃

夜间解除所有门铃与卧室门铃的配对，早上再重新配对。

- **触发器**：时间
  - **在时间**：`22:00`
- **动作**：UniFi Protect: Set chime paired doorbells

{% details "YAML example for unpairing a chime at night" %}

{% example %}
automation: |
  alias: "Unpair the bedroom chime at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: unifiprotect.set_chime_paired_doorbells
      data:
        device_id: 1234567890abcdef1234567890abcdef
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
