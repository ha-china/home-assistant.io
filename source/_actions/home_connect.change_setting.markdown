---
title: "更改设置"
action: home_connect.change_setting
domain: home_connect
description: "更改 Home Connect 电器上的某项设置。"
related_actions:
  - home_connect.set_program_and_options
  - home_connect.start_selected_program
---

使用此动作可更改 Home Connect 电器上的某项设置，例如开启童锁或将电器切换到其他模式。你需要选择电器、要更改的设置以及要设置的值。

设置通过其 Home Connect 键来标识，例如 `BSH.Common.Setting.ChildLock`。该值可以是文本、整数或开关，具体取决于该设置所期望的类型。

{% include actions/ui_header.md %}

要从自动化或脚本中更改设置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Home Connect: 更改设置**。
6. 选择你要更改的电器。
7. 输入设置的键以及要设置的值。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Device:
  description: 你要更改的 Home Connect 电器。
Key:
  description: "要更改的设置的键，例如 `BSH.Common.Setting.ChildLock`。"
Value:
  description: 要为该设置设置的值。可接受的值取决于该设置。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `home_connect.change_setting`。一个开启童锁的基本示例如下所示：

{% example %}
action: |
  action: home_connect.change_setting
  data:
    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
    key: "BSH.Common.Setting.ChildLock"
    value: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 你要更改的 Home Connect 电器的设备 ID。
  required: true
  type: string
key:
  description: "要更改的设置的键，例如 `BSH.Common.Setting.ChildLock`。"
  required: true
  type: string
value:
  description: 要为该设置设置的值。可接受的值取决于该设置，可以是文本、数字或开关（`true` 或 `false`）。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 你可以更改哪些设置取决于你的电器。Home Connect API 并不总是与 Home Connect 应用一致，因此应用中可用的某些设置可能无法通过 Home Assistant 生效。
- 该值必须与设置所期望的类型匹配。开关使用 `true` 或 `false`，而其他设置则期望文本或整数。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离家时锁定电器控制

当所有人都离开时，开启烤箱的童锁，这样在你外出期间就无法更改控制。

- **触发器**：状态改变
  - **实体**：家庭区域
  - **到**：0
- **动作**：Home Connect: 更改设置
  - **键**：`BSH.Common.Setting.ChildLock`
  - **值**：`True`
  - **设备 ID**：`a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "离家时锁定烤箱控制"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: home_connect.change_setting
      data:
        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
        key: "BSH.Common.Setting.ChildLock"
        value: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
