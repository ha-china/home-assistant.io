---
title: "清除 TTS 缓存"
action: tts.clear_cache
domain: tts
description: "移除缓存的文本转语音（text-to-speech）文件并清空内存。"
related_actions:
  - tts.speak
  - tts.say
---

使用此动作移除缓存的文本转语音文件并清空内存中的缓存。当您想释放空间或强制重新生成消息时，这会很有用。要保留您经常使用的消息，可以只移除若干天内未使用的文件。

{% include actions/ui_header.md %}

要从自动化或脚本中清除缓存：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **清除 TTS 缓存**。
6. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Days unused:
  description: 只移除这么多天内未使用的文件，范围为 1 到 3650。例如，值为 30 时会保留最近 30 天内播放过的所有消息。如果省略，则移除所有缓存文件。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tts.clear_cache`。以下示例移除 30 天内未使用的文件：

{% example %}
action: |
  action: tts.clear_cache
  data:
    days: 30
{% endexample %}

### YAML 中的选项

{% options_yaml %}
days:
  description: 只移除这么多天内未使用的文件，范围为 1 到 3650。例如，值为 30 时会保留最近 30 天内播放过的所有消息。如果省略，则移除所有缓存文件。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 不带 `days` 时，清除缓存会同时移除已存储的文件和内存中的缓存。下次播放消息时会重新生成。更多详情，请参阅[缓存部分](/home-assistant/integrations/tts/#cache)。
- 带 `days` 时，每次从某个文件播放消息，该文件都会被计为已使用。仍在内存缓存中的消息永远不会被移除。
- Home Assistant 不会自行清除缓存。为保持缓存较小，可以在自动化中带 `days` 参数调用此动作，例如每周一次。

{% include actions/stuck.md %}

{% include actions/related.md %}
