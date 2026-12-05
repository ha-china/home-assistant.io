---
title: "获取包裹"
action: seventeentrack.get_packages
domain: seventeentrack
response: required
description: "查询 17Track API 以获取最新的包裹数据。"
related_actions:
  - seventeentrack.add_package
  - seventeentrack.archive_package
---

**17TRACK: Get packages** 动作会查询 17Track API，并返回您所追踪包裹的最新数据。您可以将结果限制为处于特定状态的包裹，例如运输途中或待取件的包裹。

当您想在自动化或脚本中使用最新的包裹信息时，这个动作非常实用，例如给自己发送一条通知，列出今天正在派送的所有包裹。

{% include actions/ui_header.md %}

要在自动化或脚本中获取包裹数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **17TRACK: Get packages**。
6. 选择要查询的 **17Track service**，并可选择要返回哪些 **Package states**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `result`。
8. 选择 **Save**。```

此动作不支持目标。在用户界面中，您通过 **17Track service** 字段来选择 17Track 服务，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
17Track service:
  description: 要为其获取包裹的 17Track 服务。
  required: true
Package states:
  description: 仅返回处于所选状态的包裹。留空时返回所有包裹。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `seventeentrack.get_packages`。一个基本示例如下：

{% example %}
action: |
  action: seventeentrack.get_packages
  data:
    config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
    package_state:
      - delivered
      - in_transit
  response_variable: result
{% endexample %}

这会在 `result` 响应变量中返回匹配的包裹，位于 `result.packages` 下。
### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要为其获取包裹的 17Track 服务配置条目的 ID。
  required: true
  type: string
package_state:
  description: >
    仅返回处于所列状态的包裹。省略时返回所有包裹。可为
    `not_found`、`in_transit`、`expired`、
    `ready_to_be_picked_up`、`undelivered`、`delivered` 或 `alert` 中的一项或多项。
  required: false
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `packages` 列表。每个条目通过以下字段描述一个包裹：

- `tracking_number`：包裹的追踪单号。
- `friendly_name`：您为包裹设置的友好名称。
- `status`：包裹的当前状态。
- `info_text`：最新追踪事件的简短描述。
- `location`：包裹最后已知的位置。
- `timestamp`：最新追踪事件的时间，采用 ISO 8601 格式。仅在 17Track 报告了时间时才会出现。
- `origin_country`：包裹的发货国家/地区。
- `destination_country`：包裹的目的地国家/地区。
- `package_type`：包裹的类型。
- `tracking_info_language`：追踪信息的语言。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
