---
title: "使用 TTS 发送通知"
description: "关于如何在 Home Assistant 中使用 TTS 动作和 media_player 设置 Notify 集成的说明。"
ha_release: 0.117
ha_iot_class: Local Push
ha_quality_scale: internal
ha_domain: notify
---

notify TTS 平台允许您使用 TTS 集成的 [speak](/home-assistant/integrations/tts/#action-speak) 或旧版 [say](/home-assistant/integrations/tts/#action-say-legacy) 动作以及 [media_player](/home-assistant/integrations/media_player) 来提醒您重要事件。此集成为您的自动化和警报提供了一个简单的接口。

要使用此集成，您必须已经安装并配置了 TTS 平台，并且有一个与 TTS 平台配合工作的 media_player。

要在您的安装中启用此平台，请参考以下使用 [google_translate](/home-assistant/integrations/google_translate/) 和示例 `media_player.living_room` 的示例。

在您的 {% term "`configuration.yaml`" %} 文件中输入：

```yaml
notify:
  - platform: tts
    name: in_the_living_room
    entity_id: tts.google_translate_en_com
    media_player: media_player.living_room
```

{% configuration %}
  name:
    description: notify 动作的名称。
    required: true
    type: string
  entity_id:
    description: "要作为目标的 TTS 实体（entity）的 `entity_id`。使用 `entity_id` 或 `tts_service` 来指定 TTS 平台。"
    required: exclusive
    type: string
  tts_service:
    description: "TTS 平台的 `service_name`。使用 `entity_id` 或 `tts_service` 来指定 TTS 平台。"
    required: exclusive
    type: string
  media_player:
    description: "media_player 的 `entity_id`。"
    required: true
    type: string
  language:
    description: "传递给 TTS `speak` 或 `say` 动作的 `language`。"
    required: false
    type: string
{% endconfiguration %}
