---
title: "保存场景"
action: knx.save_scene
domain: knx
description: "告诉 KNX 执行器将其当前状态存储到 KNX 场景中。"
related_actions:
  - scene.turn_on
  - knx.send
---

**保存场景**（Save scene）动作会告诉 KNX 执行器将其当前状态存储到 KNX 场景 {% term entity %} 的场景中。下次激活该场景时，执行器会恢复该状态。

当您想在不更改 ETS 中设备参数的情况下调整场景时，这非常有用。例如，调暗灯光并调整百叶窗，直到房间看起来符合您的喜好，然后将该状态保存为您的晚间场景。

该动作会向场景的组地址发送一条设置了学习位的 DPT 18.001 场景控制报文。分配给该组地址的每个执行器都会在实体的场景编号下存储其当前状态。保存场景不会激活它，也不会更改场景实体的状态。

{% important %}

执行器必须支持场景学习。某些执行器只有在 ETS 参数中启用了该功能时才接受此操作。请查看您的设备文档。

{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中保存场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 KNX 场景。
6. 从该目标显示的动作中，选择 **Save scene**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `knx.save_scene`。一个基本示例如下：

{% example %}
action: |
  action: knx.save_scene
  target:
    entity_id: scene.living_room_evening
{% endexample %}

这会告诉客厅晚间场景的执行器将其当前状态存储到该场景中。

### YAML 中的选项

除了目标之外，此动作没有其他 YAML 选项。

{% include actions/targets.md domain="scene" %}

只有 KNX 场景实体会受到影响。目标设备、区域、楼层或标签背后的其他场景将被跳过。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
