---
title: 调用查询
action: squeezebox.call_query
domain: squeezebox
description: "调用自定义的 Squeezebox JSON-RPC API 查询，并将结果存储在播放器上。"
related_actions:
  - squeezebox.call_method
---

使用此动作对 Squeezebox JSON-RPC API 运行自定义查询。与[调用方法](/home-assistant/actions/squeezebox.call_method/)不同，此动作会将查询结果存储在 Squeezebox 播放器的 `query_result` 属性中，因此您可以在后续步骤中读取它。

您可以在 API 文档中找到可用的命令，地址为 `http://HOST:PORT/html/docs/cli-api.html?player=`，其中 `HOST` 和 `PORT` 是您的 Lyrion Music Server 的主机名和端口。

{% include actions/ui_header.md %}

要从自动化或脚本中运行查询：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要查询的 Squeezebox 播放器。
6. 在该目标显示的动作中，在 **Squeezebox (Lyrion Music Server)** 下，选择**调用查询**。
7. 填写您想要使用的选项。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Command:
  description: 传递给 Lyrion Music Server 的命令（CLI 文档中的 `p0`）。
Parameters:
  description: 传递给 Lyrion Music Server 的附加参数列表（CLI 文档中的 `p1` 到 `pN`）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `squeezebox.call_query`。一个基本示例如下：

{% example %}
action: |
  action: squeezebox.call_query
  target:
    entity_id: media_player.kitchen
  data:
    command: albums
    parameters:
      - "0"
      - "20"
      - "search:Revolver"
{% endexample %}

这会向服务器查询与 "Revolver" 匹配的专辑，并将结果存储在播放器的 `query_result` 属性中。

### YAML 中的选项

{% options_yaml %}
command:
  description: 传递给 Lyrion Music Server 的命令（CLI 文档中的 `p0`）。
  required: true
  type: string
parameters:
  description: 传递给 Lyrion Music Server 的附加参数列表（CLI 文档中的 `p1` 到 `pN`）。
  required: false
  type: list
{% endoptions_yaml %}

## 了解更多

- 查询结果存储在目标 Squeezebox 播放器的 `query_result` 属性中。您可以在后续步骤中使用模板读取它，例如 `{{ state_attr('media_player.kitchen', 'query_result') }}`。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
