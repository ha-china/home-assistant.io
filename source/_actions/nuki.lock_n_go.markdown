---
title: "Lock 'n' Go（即走即锁）"
action: nuki.lock_n_go
domain: nuki
description: "解锁 Nuki 智能锁，等待几秒钟，然后重新上锁。"
related_actions:
  - nuki.set_continuous_mode
---

使用此动作解锁 Nuki 智能锁，让门保持开启片刻，然后自动重新上锁。这非常适合在不让门一直处于解锁状态的情况下放人进来。等待时间（默认为 20 秒）在 Nuki 应用中设置。

{% include actions/ui_header.md %}

要从自动化或脚本中运行 Lock 'n' Go：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的区域、楼层、设备、标签或实体（entity）。
6. 在该目标显示的动作中，在 **Nuki Bridge** 下，选择 **Lock 'n' Go**。
7. 如果希望在解锁时同时拉开锁舌，请开启 **Unlatch**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Unlatch:
  description: "解锁时是否同时拉开锁舌。默认为关闭。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nuki.lock_n_go`。一个基本示例如下：

{% example %}
action: |
  action: nuki.lock_n_go
  target:
    entity_id: lock.front_door
{% endexample %}

这会在 `lock.front_door` 上运行 Lock 'n' Go。

### YAML 中的选项

{% options_yaml %}
unlatch:
  description: "解锁时是否同时拉开锁舌。"
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 在 Nuki 应用中调整解锁与重新上锁之间的等待时间。
- 拉开锁舌会将门闩拉开。仅当您的安装支持此功能且您希望门可以自由摆动时才启用它。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：一键让访客进入

使用此自动化，在您按下仪表盘按钮时运行 Lock 'n' Go，让访客可以进入，而门不会一直保持解锁状态。

- **触发器**：状态已改变
  - **实体**：访客入口辅助元素
- **动作**：Nuki Bridge: Lock 'n' Go
  - **目标**：前门锁

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Let a guest in with Lock 'n' Go"
    triggers:
      - trigger: state
        entity_id: input_button.guest_entry
    actions:
      - action: nuki.lock_n_go
        target:
          entity_id: lock.front_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
