---
title: "跳过更新"
action: update.skip
domain: update
description: "将当前可用的更新标记为已跳过。"
related_actions:
  - update.install
  - update.clear_skipped
---

使用此动作将当前可用的更新标记为已跳过，例如隐藏一个你还不想安装的更新。

{% include actions/ui_header.md %}

要从自动化或脚本中跳过更新：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要跳过的更新。
6. 在该目标显示的动作中，选择 **跳过更新**。
7. 选择 **保存**。

### 界面中的选项

此动作除目标外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `update.skip`。一个基本示例如下：

{% example %}
action: |
  action: update.skip
  target:
    entity_id: update.my_light_bulb
{% endexample %}

这将跳过 `update.my_light_bulb` 当前可用的更新。

### YAML 中的选项

此动作除目标外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 小贴士

- 跳过更新后，实体会恢复为 `off` 状态，表示没有可用更新。
- 跳过并不会阻止安装。你仍然可以使用[安装更新](/home-assistant/actions/update.install/)动作安装最新版本。
- 当有更新的版本可用时，实体会再次恢复为 `on` 状态。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：更新出现时自动跳过

一旦某个特定设备的更新出现，就自动跳过它，例如你手动更新的设备。

- **触发器**：状态改变：更新变为可用
- **动作**：跳过更新
  - **目标**：办公室路由器更新

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Skip office router updates automatically"
    triggers:
      - trigger: state
        entity_id: update.office_router_firmware
        to: "on"
    actions:
      - action: update.skip
        target:
          entity_id: update.office_router_firmware
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
