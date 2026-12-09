---
title: "启动已选程序"
action: home_connect.start_selected_program
domain: home_connect
description: "启动 Home Connect 家电上已选择的程序。"
related_actions:
  - home_connect.set_program_and_options
  - home_connect.change_setting
---

使用此动作启动 Home Connect 家电上已选择的程序，例如开始您之前在设备本身上设置的洗涤程序。您可以传入仅限启动的选项，以便在程序开始时应用它们。您还可以使用此动作更新已激活但正在等待延迟启动的程序上的这些仅限启动的选项。

如果当前有程序正在运行，该动作会使用您的选项重新启动该程序。如果没有程序在运行，它会启动设备上已选择的程序。

{% include actions/ui_header.md %}

要从自动化或脚本中启动已选程序：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 从动作列表中搜索并选择 **Home Connect: 启动已选程序**。
6. 选择您要启动的家电。
7. 可选：设置程序应何时开始或结束。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Device:
  description: 您要启动其已选程序的 Home Connect 家电。
Start in relative:
  description: 程序应何时开始，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。
  required: false
Finish in relative:
  description: 程序应何时结束，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `home_connect.start_selected_program`。一个基本示例如下：

{% example %}
action: |
  action: home_connect.start_selected_program
  data:
    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 您要启动其已选程序的 Home Connect 家电的设备 ID。
  required: true
  type: string
b_s_h_common_option_start_in_relative:
  description: 程序应何时开始，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。
  required: false
  type: integer
b_s_h_common_option_finish_in_relative:
  description: 程序应何时结束，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 此动作只能启动已选择的程序。要首先选择程序，请使用 [设置程序和选项](/home-assistant/actions/home_connect.set_program_and_options/) 动作。
- 开始和结束时间选项是仅限启动的选项。它们会在程序开始时应用，或者在您更新正在等待延迟启动的程序时应用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：启动已选程序并设置延迟结束

启动洗衣机上已选择的任何程序，并设置为两小时后结束，这样您到家时衣物就洗好了。

- **触发器**：状态改变
  - **实体**：You person
  - **到**：Away
- **动作**：Home Connect: 启动已选程序
  - **Finish in relative**：`7200` 秒
  - **设备 ID**：`a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Start the washer to finish in two hours"
  triggers:
    - trigger: state
      entity_id: person.you
      to: "not_home"
  actions:
    - action: home_connect.start_selected_program
      data:
        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
        b_s_h_common_option_finish_in_relative: 7200
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
