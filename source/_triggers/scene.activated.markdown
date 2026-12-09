---
title: "场景已激活"
trigger: scene.activated
domain: scene
description: "在一个或多个场景被激活时触发。"
---

当你希望每次场景被激活时都运行某个自动化，可以使用此触发器。这在激活场景的同时还需要执行后续操作时非常有用，例如发送通知、开始媒体播放，或调整不属于该场景本身的设备。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择你想要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你想要监控的区域、楼层、设备、标签或场景实体。
5. 在该目标显示的触发器中，选择 **Scene activated**。
6. 选择 **Save**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `scene.activated`。一个基本示例如下：

{% example %}
trigger: |
  trigger: scene.activated
  target:
    entity_id: scene.movie_night
{% endexample %}

每当 `scene.movie_night` 被激活时，它都会做出响应。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md %}

## 了解更多

- 此触发器在每次场景被激活时都会响应，包括连续多次激活同一场景的情况。
- 场景没有 `on` 或 `off` 状态。它的状态是上次被激活的日期和时间。当该时间发生变化时，此触发器会响应，包括新场景的首次激活。
- 变为 `unavailable` 或 `unknown` 不算作场景激活。
- 如果你只需要在自动化中激活场景，请改用相关的 [**Activate scene**](/home-assistant/actions/scene.turn_on/) 动作。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当电影之夜场景被激活时，将电视切换到电影信号源

当你激活电影之夜场景时，此自动化还会将客厅电视切换到 HDMI 1 输入。当电视不属于该场景时（例如其他场景或其他人也会使用这台电视），这会非常有用。

- **触发器**：Scene activated
  - **目标**：电影之夜场景
- **动作**：选择媒体播放器信号源
  - **目标**：客厅电视
  - **信号源**：HDMI 1

{% details "YAML example for switching TV input with a scene" %}

{% example %}
automation: |
  - alias: "Switch TV to movie source on movie night"
    triggers:
      - trigger: scene.activated
        target:
          entity_id: scene.movie_night
    actions:
      - action: media_player.select_source
        target:
          entity_id: media_player.living_room_tv
        data:
          source: "HDMI 1"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
