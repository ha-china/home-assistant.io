---
description: 将 Paperless-ngx 集成到 Home Assistant 的说明
ha_release: 2025.6
ha_domain: paperless_ngx
related:
  - url: https://docs.paperless-ngx.com/
    title: Paperless-ngx
---

**Paperless-ngx** {% term integration %} 允许您将 [Paperless-ngx](https://docs.paperless-ngx.com/) 实例连接到 Home Assistant，并监控其状态和活动。

## 前提条件

{% important %}
此集成仅在 **Paperless-ngx 2.19 或更高版本**上得到完全支持。不支持更早的版本。
{% endimportant %}

为确保此集成的完整功能，您必须对所有与文档相关的资源（包括文档、标签、文档类型和通信人）拥有**读取权限**。

要启用诊断传感器的监控，您必须拥有**管理员权限**。如果没有管理员权限，将无法访问特定的 API 端点，传感器状态也将不可用。

{% details "创建访问令牌" %}

1. 登录您的 **Paperless-ngx** 实例。
2. 在右上角，选择您的个人资料图标。
3. 选择 **My Profile**（我的个人资料）。
4. 在 **API Auth Token** 下，选择文本框旁边的 **Refresh**（刷新）按钮以生成新令牌。确认时选择 **yes**（是）。
5. 复制该令牌，并在 Home Assistant 的集成设置过程中使用它。

{% enddetails %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "用于连接 Paperless-ngx 实例的 URL。"
API key:
  description: "用于连接 Paperless-ngx API 的 API 密钥。"
Verify SSL certificate:
  description: "验证 Paperless-ngx 实例的 SSL 证书。如果您使用的是自签名证书，请禁用此选项。"
{% endconfiguration_basic %}

## 使用场景

此集成可用于构建自动化，以帮助您并通知您 paperless 实例中的新文档。
更新传感器可以在有新的 paperless-ngx 版本可用时通知您。

## 支持的功能

Paperless-ngx 集成为 Home Assistant 提供统计和诊断实体。
以下是这些实体及其功能的概览。

## 传感器

此集成为来自 Paperless-ngx 的以下信息提供 {% term sensors %}：

| 传感器                   | 描述                                                                    |
|--------------------------|--------------------------------------------------------------------------------|
| **Correspondents**（通信人）       | 表示已定义的通信人总数。                          |
| **Document types**（文档类型）       | 表示已定义的文档类型总数。                          |
| **Documents in inbox**（收件箱中的文档）   | 表示当前收件箱中的文档数量。                      |
| **Tags**（标签）                 | 表示已定义的标签总数                                     |
| **Total characters**（总字符数）     | 表示从所有文档中提取的字符总数。         |
| **Total documents**（文档总数）      | 表示已存储的文档总数。                                |
| **Total storage**（总存储空间）        | 表示 Paperless-ngx 使用的总磁盘空间。                          |
| **Available storage**（可用存储空间）    | 表示 Paperless-ngx 剩余的可用磁盘空间。                |
| **Status database**（数据库状态）      | 表示数据库是否可访问且正常运行。         |
| **Status index**（索引状态）         | 表示文档索引服务是否正常运行。                |
| **Status classifier**（分类器状态）    | 表示文档分类器服务是否正常运行。         |
| **Status Celery**（Celery 状态）        | 表示 Celery 任务队列是否处于活动状态并正在处理任务。        |
| **Status Redis**（Redis 状态）         | 表示用于任务排队的 Redis 服务是否可用。        |
| **Status sanity**（完整性状态）        | 表示 Paperless-ngx 文档的完整性。                           |
| **Software**（软件）             | 表示是否有新的 Paperless-ngx 更新可用。                    |

## 自动化示例

{% details "有新文档可用时发送推送通知" %}

```yaml
alias: New document push notification
description: Sends a push notification if a new document is available
triggers:
  - entity_id: sensor.paperless_documents_inbox
    to: null
    trigger: state
conditions:
  - condition: template
    value_template: |
      {% if trigger.from_state is not none and trigger.to_state is not none %}
        {{ trigger.to_state.state > trigger.from_state.state }}
      {% else %}
        false
      {% endif %}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    metadata: {}
    data:
      message: A new document is available.
```
{% enddetails %}

## 数据更新

此集成使用基于拉取的机制获取数据。

- **统计传感器**每 **120 秒**拉取一次  
- **诊断传感器**每 **300 秒**拉取一次  
- 用于检测新 Paperless-ngx 版本的**更新检查**每 **24 小时**执行一次

## 已知限制

使用此集成存在一些已知的限制：

- 此集成仅在 **Paperless-ngx 2.19 或更高版本**上得到完全支持。不支持更早的版本。
- 要启用诊断传感器的监控，您必须拥有**管理员权限**。如果没有管理员权限，将无法访问特定的 API 端点，传感器状态也将不可用。

## 故障排除

{% details "消息：'Invalid hostname or IP address'" %}

如果您收到 **Invalid hostname or IP address**（无效的主机名或 IP 地址）消息，请尝试以下步骤：

1. 确保您输入了完整的 URL，例如 `https://paperless.example.com` 或 `https://192.168.178.11:8011`。

2. SSL 默认处于启用状态。如果您使用的是未加密的连接，则必须在 URL 中显式使用 `http://` 而不是 `https://`。

3. 如果您使用的是自签名证书，请禁用 **Verify SSL certificate**（验证 SSL 证书）选项。

{% enddetails %}

{% details "消息：'The token does not have permission to access the API'" %}

如果您收到 **The token does not have permission to access the API**（令牌无权访问 API）消息，请尝试以下步骤：

1. 验证令牌是否仍然有效，以及是否已正确分配给该用户。

2. 使用位于
`https://paperless.example.com/api/schema/view/`
的 Swagger 界面测试该令牌
   - 在 Swagger UI 中点击 **"Authorize"**（授权），在 **tokenAuth (apiKey)** 处输入您的令牌。
   - 然后，尝试访问相关端点（如 `/api/statistics/`），以确保它们按预期响应。

3. 如果在 Swagger 中一切正常，但集成仍然失败，请检查反向代理（例如 NGINX）是否返回了 **HTTP 403 错误**。如果是，集成也可能将此报告为权限问题。

{% enddetails %}
