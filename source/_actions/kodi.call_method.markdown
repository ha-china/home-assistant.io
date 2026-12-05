---
title: "调用方法"
action: kodi.call_method
domain: kodi
description: "使用可选参数调用 Kodi JSON-RPC API 方法。"
related_actions:
  - kodi.add_to_playlist
---

使用此动作调用 [Kodi JSON-RPC API](https://kodi.wiki/view/JSON-RPC_API) 方法，例如触发媒体库扫描或运行附加组件。你可以传入该方法接受的任何参数。

{% include actions/ui_header.md %}

要从自动化或脚本中调用方法：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Kodi 媒体播放器。
6. 从该目标显示的动作中，在 **Kodi** 下，选择 **调用方法**。
7. 输入 **方法** 及其所需的任何参数。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Method:
  description: 要调用的 Kodi JSON-RPC API 方法的名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `kodi.call_method`。一个基本示例如下所示：

{% example %}
action: |
  action: kodi.call_method
  target:
    entity_id: media_player.kodi
  data:
    method: VideoLibrary.Scan
{% endexample %}

### YAML 中的选项

{% options_yaml %}
method:
  description: 要调用的 Kodi JSON-RPC API 方法的名称。
  required: true
  type: string
{% endoptions_yaml %}

除了 `method` 之外，你还可以传入该 API 方法接受的任何参数。

{% include actions/targets.md domain="media_player" %}

## 须知

当 Kodi JSON-RPC API 返回数据时，Home Assistant 会在事件总线上触发一个 `kodi_call_method_result` 事件，你可以将其用作自动化触发器。事件数据如下所示：

```yaml
entity_id: media_player.kodi
result_ok: true
input: <the input parameters of the action>
result: <the data received from the Kodi API>
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
