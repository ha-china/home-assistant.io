---
title: "获取队列"
action: sonos.get_queue
domain: sonos
response: required
description: "返回 Sonos 扬声器队列的内容。"
related_actions:
  - sonos.play_queue
  - sonos.remove_from_queue
---

使用此动作获取 Sonos 扬声器队列的内容，例如查找特定曲目并将其移除，或显示接下来要播放的内容。

{% include actions/ui_header.md %}

要从自动化或脚本中获取 Sonos 队列：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要控制的 Sonos 扬声器。您也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **Get queue**。
7. 在 **Response variable** 字段中，输入一个用于存储队列数据的名称，例如 `queue`。您将在后续步骤中使用此名称来读取队列。
8. 选择 **Save**。

### UI 中的选项

此动作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sonos.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonos.get_queue
  target:
    entity_id: media_player.living_room
  response_variable: queue
{% endexample %}

{% include actions/targets.md domain="media_player" %}

## 响应数据

{% include actions/response.md %}

此动作会返回您所定位的每个扬声器的队列，以扬声器的实体 ID 作为键。列表中的每一项都包含以下字段：

- `media_title`：曲目标题。
- `media_album_name`：曲目所属的专辑。
- `media_artist`：曲目的艺术家。
- `media_content_id`：曲目的内容标识符。

响应的简化示例如下：

```yaml
media_player.living_room:
  - media_title: Lazy Sunday
    media_album_name: Morning Coffee
    media_artist: The Beanery
    media_content_id: x-sonos-http:track%3a1234.mp3
  - media_title: Slow Down
    media_album_name: Morning Coffee
    media_artist: The Beanery
    media_content_id: x-sonos-http:track%3a5678.mp3
```

## 其他须知

- 将[从队列中移除](/home-assistant/actions/sonos.remove_from_queue/)动作与此动作结合使用，可以清除特定曲目。下面的示例会获取队列，按相反顺序遍历它，并移除标题或专辑中包含“holiday”一词的任何曲目：

```yaml
- action: sonos.get_queue
  target:
    entity_id: media_player.living_room
  response_variable: queue
- variables:
    queue_len: "{{ queue['media_player.living_room'] | length }}"
- repeat:
    sequence:
      - variables:
          title: "{{ queue['media_player.living_room'][queue_len - repeat.index]['media_title'].lower() }}"
          album: "{{ queue['media_player.living_room'][queue_len - repeat.index]['media_album_name'].lower() }}"
          position: "{{ queue_len - repeat.index }}"
      - if:
          - "{{ 'holiday' in title or 'holiday' in album }}"
        then:
          - action: sonos.remove_from_queue
            target:
              entity_id: media_player.living_room
            data:
              queue_position: "{{ position }}"
    until:
      - "{{ queue_len == repeat.index }}"
```

{% include actions/stuck.md %}

{% include actions/related.md %}
