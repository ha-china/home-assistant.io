---
title: "同步"
action: harmony.sync
domain: harmony
description: "将 Harmony Hub 配置与 Harmony 云端同步。"
related_actions:
  - harmony.change_channel
---

使用此操作可在 Harmony Hub 与 Harmony 云端之间强制进行同步。在 Harmony 应用中更改了活动、设备或命令之后运行此操作，以便 Home Assistant 获取最新配置。

{% include actions/ui_header.md %}

要在自动化或脚本中同步 Harmony Hub：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的 Harmony 遥控器。
6. 在该目标显示的动作中，在 **Logitech Harmony Hub** 下，选择 **Sync**。
7. 选择 **Save**。

### 界面中的选项

此操作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `harmony.sync`。一个基本示例如下：

{% example %}
action: |
  action: harmony.sync
  target:
    entity_id: remote.tv_room
{% endexample %}

这会将 `remote.tv_room` 的配置与 Harmony 云端同步。

{% include actions/targets.md domain="remote" %}

## 了解更多

- 包含可用活动、设备和命令的配置文件会在启动时写入您的 Home Assistant 配置目录。当您在 Harmony 应用中做出更改后想要刷新该信息时，请运行此操作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
