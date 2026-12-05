---
title: "归档包裹"
action: seventeentrack.archive_package
domain: seventeentrack
description: "按跟踪号在 17Track 中归档包裹。"
related_actions:
  - seventeentrack.get_packages
  - seventeentrack.add_package
---

**17TRACK: Archive package** 动作会按跟踪号在您的 17Track 账户中归档包裹，使 17Track 不再主动跟踪它。

当您想在包裹送达后进行整理时，这个功能非常实用，例如在包裹被标记为已送达后自动将其归档。

{% include actions/ui_header.md %}

要从自动化或脚本中归档包裹：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **17TRACK: Archive package**。
6. 选择 **17Track 服务**，然后输入要归档的 **Package tracking number**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您需要通过 **17Track 服务** 字段来选择 17Track 服务，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
17Track 服务:
  description: 包裹所属的 17Track 服务。
  required: true
包裹跟踪号:
  description: 要归档的包裹的跟踪号。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `seventeentrack.archive_package`。一个基本示例如下：

{% example %}
action: |
  action: seventeentrack.archive_package
  data:
    config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
    package_tracking_number: RU0103445624A
{% endexample %}

这会在 17Track 中归档该包裹。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    包裹所属的 17Track 服务配置条目的 ID。
  required: true
  type: string
package_tracking_number:
  description: >
    要归档的包裹的跟踪号。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当已送达跟踪号被设置时归档包裹

当保存已送达跟踪号的辅助元素（helper）发生变化时，在 17Track 中归档该包裹。

- **触发器**：状态改变
  - **实体**：已送达跟踪号辅助元素
- **动作**：17TRACK: Archive package

{% details "YAML example for archiving a delivered package" %}

{% example %}
automation: |
  alias: "Archive delivered package"
  triggers:
    - trigger: state
      entity_id: input_text.delivered_tracking_number
  actions:
    - action: seventeentrack.archive_package
      data:
        config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
        package_tracking_number: "{{ states('input_text.delivered_tracking_number') }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
