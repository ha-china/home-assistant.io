---
title: "添加包裹"
action: seventeentrack.add_package
domain: seventeentrack
description: "通过跟踪号将包裹添加到 17Track。"
related_actions:
  - seventeentrack.get_packages
  - seventeentrack.archive_package
---

**17TRACK: Add a package** 动作会通过跟踪号将包裹添加到您的 17Track 账户，让 17Track 开始为您跟踪该包裹。

当您想直接从 Home Assistant 开始跟踪某个货运包裹时，这个功能非常实用，例如通过一个从订单确认邮件中读取跟踪号的自动化。

{% include actions/ui_header.md %}

要从自动化或脚本中添加包裹：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **17TRACK: Add a package**。
6. 选择 **17Track 服务**，然后输入 **Package tracking number to add** 和 **Package friendly name**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您通过 **17Track 服务** 字段来选择 17Track 服务，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
17Track service:
  description: 要将包裹添加到的 17Track 服务。
  required: true
Package tracking number to add:
  description: 要添加的包裹的跟踪号。
  required: true
Package friendly name:
  description: 要为包裹设置的友好名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `seventeentrack.add_package`。一个基本示例如下：

{% example %}
action: |
  action: seventeentrack.add_package
  data:
    config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
    package_tracking_number: RU0103445624A
    package_friendly_name: "Example package"
{% endexample %}

这会以给定的友好名称将包裹添加到 17Track。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要将包裹添加到的 17Track 服务配置条目的 ID。
  required: true
  type: string
package_tracking_number:
  description: >
    要添加的包裹的跟踪号。
  required: true
  type: string
package_friendly_name:
  description: >
    要为包裹设置的友好名称。
  required: true
  type: string
{% endoptions_yaml %}

## 背景知识

- 将此动作与仪表盘 {% term helpers %} 结合使用，可以创建一个自动化，当您在仪表盘中输入新包裹数据时，自动将包裹添加到 17Track：
  - 为以下每个必填字段创建一个 [input text](/home-assistant/integrations/input_text/) 辅助元素：**Package tracking number to add**、**Package friendly name** 和 **17Track 服务**，然后将它们添加到仪表盘的新卡片中。
  - 由于 **17Track 服务**（`config_entry_id`）的值一旦设置就不会改变，您可以在辅助元素中预先填写并保持固定。每次添加包裹时，只需填写前两个辅助元素。
  - 您还可以创建一个 [input button](/home-assistant/integrations/input_button/) 辅助元素，并将其添加为自动化的触发器，具体请参阅[通过在仪表盘辅助元素中输入所有包裹数据来跟踪包裹的自动化示例](/home-assistant/actions/seventeentrack.add_package/#automation-track-a-package-by-entering-all-package-data-in-dashboard-helpers)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过在仪表盘辅助元素中输入跟踪号来跟踪包裹

当保存新跟踪号的辅助元素发生变化时，将该包裹添加到 17Track。

- **触发器**：状态改变
  - **实体**：Tracking number（`input_text.tracking_number`）
- **动作**：17TRACK: Add a package

{% details "使用文本辅助元素添加包裹的 YAML 示例" %}

{% example %}
automation: |
  alias: "Track new package"
  triggers:
    - trigger: state
      entity_id: input_text.tracking_number
  actions:
    - action: seventeentrack.add_package
      data:
        config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
        package_tracking_number: "{{ states('input_text.tracking_number') }}"
        package_friendly_name: "New order"
{% endexample %}

{% enddetails %}

### 自动化：通过在仪表盘辅助元素中输入所有包裹数据来跟踪包裹

在仪表盘的专用卡片中输入新包裹的跟踪号和友好名称，然后按下按钮启动此自动化。自动化会读取已添加的两个文本辅助元素，如果跟踪号不为空，则将这些值作为数据传递给 **17TRACK: Add a package** 动作。之后，它会清空输入字段以备下次使用。

- **触发器**：状态改变
  - **实体**：Add package to 17Track（`input_button.add_package_to_17track`）
- **条件**：Template
- **动作**：17TRACK: Add a package
- **动作**：Input text: Set input text value
  - **目标**：Package tracking number
- **动作**：Input text: Set input text value
  - **目标**：Package friendly name

{% details "使用仪表盘辅助元素添加包裹的 YAML 示例" %}

{% example %}
automation: |
  alias: "Add package to 17Track from dashboard helpers"
  triggers:
    - trigger: state
      entity_id: input_button.add_package_to_17track
  conditions:
    - condition: template
      value_template: >
        {{ states('input_text.package_tracking_number') | length > 0 }}
  actions:
    - action: seventeentrack.add_package
      data:
        config_entry_id: >
          {{ states('input_text.seventeentrack_config_entry_id') }}
        package_tracking_number: >
          {{ states('input_text.package_tracking_number') }}
        package_friendly_name: >
          {{ states('input_text.package_friendly_name') }}
    - action: input_text.set_value
      target:
        entity_id: input_text.package_tracking_number
      data:
        value: ""
    - action: input_text.set_value
      target:
        entity_id: input_text.package_friendly_name
      data:
        value: ""
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
