---
title: "获取队列详情"
action: music_assistant.get_queue
domain: music_assistant
response: required
description: "检索 Music Assistant 播放器当前活动队列的详细信息。"
related_actions:
  - music_assistant.transfer_queue
  - music_assistant.get_library
---

使用此动作可检索 Music Assistant 播放器当前活动队列的详细信息。它会返回队列中当前和下一个条目的信息，你可以用它来构建自定义媒体仪表盘。根据需要，它还可以返回队列中的条目。

此动作不会对播放器进行任何更改。

{% include actions/ui_header.md %}

要在自动化或脚本中获取队列详情：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要检索其队列的 Music Assistant 媒体播放器。
6. 从该目标显示的动作中，选择 **获取队列详情**。
7. 填写你要使用的选项。
8. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `queue_info`。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Limit:
  description: 返回的队列条目的最大数量。保持为 0 则只返回队列详情。
Offset:
  description: 开始返回条目的队列位置。需要设置 **Limit**。
Username:
  description: 以此 Music Assistant 用户身份检索队列条目。当该用户无权访问播放器时，此动作将失败。如果省略，则以启动该动作的 Home Assistant 用户身份检索条目（前提是该用户已关联到某个 Music Assistant 用户）；否则，以 Home Assistant 所连接的账户身份检索。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `music_assistant.get_queue`。一个基本示例如下：

{% example %}
action: |
  action: music_assistant.get_queue
  target:
    entity_id: media_player.kitchen_speaker
  response_variable: queue_info
{% endexample %}

### YAML 中的选项

{% options_yaml %}
limit:
  description: 返回的队列条目的最大数量。保持为 `0` 则只返回队列详情。
  required: false
  type: integer
  default: 0
offset:
  description: 开始返回条目的队列位置。需要设置 **Limit**。
  required: false
  type: integer
  default: 0
username:
  description: 以此 Music Assistant 用户身份检索队列条目。当该用户无权访问播放器时，此动作将失败。如果省略，则以启动该动作的 Home Assistant 用户身份检索条目（前提是该用户已关联到某个 Music Assistant 用户）；否则，以 Home Assistant 所连接的账户身份检索。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 响应数据

{% include actions/response.md %}

此动作返回目标播放器的队列详情，以实体 ID 为键。每个条目包含队列中当前和下一个条目及其元数据。

此示例将当前播放曲目的名称存储在一个[输入文本](/home-assistant/integrations/input_text/)辅助元素中，然后你可以在仪表盘上显示它：

{% example %}
script: |
  sequence:
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      response_variable: queue_info
    - action: input_text.set_value
      target:
        entity_id: input_text.now_playing
      data:
        value: "{{ queue_info['media_player.kitchen_speaker'].current_item.name }}"
{% endexample %}

当你设置了 **Limit** 时，每个条目还会包含一个 `queue_items` 列表，其中包含所请求的条目，格式与当前和下一个条目相同。每个条目都有一个 `queue_item_id`，用于在队列中标识它。

此示例发送一条通知，包含队列中前五个条目的名称：

{% example %}
script: |
  sequence:
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      data:
        limit: 5
      response_variable: queue_info
    - action: notify.notify
      data:
        message: >
          队列中：
          {{ queue_info['media_player.kitchen_speaker'].queue_items
             | map(attribute='name') | join(', ') }}
{% endexample %}

## 须知

- 某些元数据（例如收藏状态、露骨内容状态、上次播放时间、播放次数和唱片封面 URL）仅适用于 Music Assistant 资料库中的条目。
- 不设置 **Limit** 时，此动作只读取 Home Assistant 已有的队列详情。设置了限制后，它还会向 Music Assistant 服务器请求这些条目。
- 以特定用户身份检索队列条目需要 Music Assistant 服务器版本 2.11 或更高版本。

{% include actions/stuck.md %}

{% include actions/related.md %}
