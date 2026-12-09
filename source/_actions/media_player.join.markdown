---
title: "组合媒体播放器"
action: media_player.join
domain: media_player
description: "将媒体播放器组合在一起以实现同步播放。"
related_actions:
  - media_player.unjoin
---

使用此操作将媒体播放器组合在一起以实现同步播放。这仅适用于受支持的多房间音频系统。

{% include actions/ui_header.md %}

要在自动化或脚本中组合媒体播放器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择播放音频、其他播放器应跟随的媒体播放器。
6. 在该目标显示的动作中，选择 **组合媒体播放器**。
7. 设置应与目标同步播放的 **组成员**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Group members:
  description: 应与目标媒体播放器同步播放的媒体播放器。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `media_player.join`。目标播放音频，组成员跟随它：

{% example %}
action: |
  action: media_player.join
  target:
    entity_id: media_player.living_room
  data:
    group_members:
      - media_player.kitchen
      - media_player.bedroom
{% endexample %}

这会将厨房和卧室的音箱与客厅音箱同步。

### YAML 中的选项

{% options_yaml %}
group_members:
  description: 应与目标媒体播放器同步播放的媒体播放器。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于支持播放器分组的多房间音频系统。要将播放器从分组中移除，请使用[取消组合媒体播放器](/home-assistant/actions/media_player.unjoin/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：为聚会组合音箱

当触发器触发时同步多个音箱，例如在整个房屋中播放相同的音乐。

- **触发器**：状态改变
  - **实体**：聚会模式辅助元素
  - **到**：开启
- **动作**：组合媒体播放器
  - **目标**：客厅音箱
  - **组成员**：厨房音箱、卧室音箱

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Group the speakers for a party"
    triggers:
      - trigger: state
        entity_id: input_boolean.party_mode
        to: "on"
    actions:
      - action: media_player.join
        target:
          entity_id: media_player.living_room
        data:
          group_members:
            - media_player.kitchen
            - media_player.bedroom
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
