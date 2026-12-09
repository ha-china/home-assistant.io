---
description: 将 Gatus 与 Home Assistant 集成的说明。
ha_release: 2026.8
ha_domain: gatus
---

**Gatus** {% term integration %} 将 Home Assistant 与您的 [Gatus](https://gatus.io) 监控实例连接起来。Gatus 是一个面向开发者的健康仪表盘，可让您使用 HTTP、ICMP、TCP 和 DNS 查询来监控您的服务，并根据状态码、响应时间、证书过期时间和响应内容等条件评估结果。

## 使用场景

- 在 Home Assistant 仪表盘上显示自托管服务的实时状态。
- 当被监控的服务宕机或恢复时触发自动化或发送通知。
- 将端点状态与其他 Home Assistant 实体结合，以协调对故障的响应，例如切换到备用服务或通知特定人员。

## 支持的设备

该集成会在 Gatus 服务下为您的 Gatus 实例中配置的每个端点创建一个设备。当在 Gatus 中添加或删除端点时，该集成会在定期轮询更新期间动态创建或删除相应的设备和实体。

## 前提条件

您需要 Gatus 实例的基础 URL，例如 `http://gatus.local:8080` 或 `https://status.example.com`。

如果您的 Gatus 实例需要身份验证，您还需要以下之一：

- 用于 HTTP 基本身份验证（HTTP Basic Authentication）的用户名和密码。
- API 密钥（API 令牌或 Bearer 令牌）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "您的 Gatus 状态页实例的完整基础 URL，包括协议和端口。例如：`http://gatus.local:8080` 或 `https://status.example.com`。"
Username:
  description: "用于 HTTP 基本身份验证的可选用户名。"
Password:
  description: "用于 HTTP 基本身份验证的可选密码。"
API key:
  description: "用于身份验证的可选 API 密钥（API 令牌或 Bearer 令牌）。"
{% endconfiguration_basic %}

### 支持的版本

此集成支持 **Gatus 5.x.x 或更高版本**。

## 支持的功能

**Gatus** {% term integration %} 提供以下实体。

### 二进制传感器

对于在 Gatus 中配置的每个端点，该集成会创建以下二进制传感器：

- **连接性**：当该端点最近一次检查成功时报告 `on`（已连接），失败时报告 `off`（已断开）。

### 传感器

对于在 Gatus 中配置的每个端点，该集成会创建以下传感器：

- **响应时间**：报告最近一次健康检查的延迟（毫秒，ms）。
- **状态码**：报告最近一次健康检查的数字状态码。对于 HTTP 端点，这是 HTTP 状态码。
- **最近事件**：报告最近的事件类型（`start`、`healthy`、`unhealthy` 或 `resolved`）。
- **证书过期时间**：报告 SSL/TLS 证书过期的时间戳。仅为启用了证书监控的端点创建。
- **DNS 响应码**：报告 DNS 查询响应码（例如 `no_error`、`format_error`、`server_failure`、`non_existent_domain`、`not_implemented`、`refused`）。仅为启用了 DNS 监控的端点创建。

## Gatus 自动化示例

以下是一些帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}

### 服务宕机时发送通知

当您监控的某个端点健康检查失败时，立即收到通知。

要在 UI 中创建此自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并创建一个新的自动化。
2. 添加一个**状态改变**触发器。
3. 在**实体**中，选择您要监控的端点对应的 Gatus 二进制传感器。
4. 在**到**中，输入 `off`。
5. 添加**发送通知消息**动作。
6. 在**目标**中，选择您设备的通知实体，例如 **My Phone**（`notify.my_phone`）。
7. 在**消息**中，输入 `Service {{ trigger.to_state.name }} is down!`。

{% details "YAML 配置示例" %}

{% example %}
automation: |
  alias: "Notify when a Gatus endpoint goes down"
  triggers:
    - trigger: state
      entity_id: binary_sensor.my_gatus_endpoint
      to: "off"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        message: "Service {{ trigger.to_state.name }} is down!"
{% endexample %}

{% enddetails %}

### 服务恢复时发送通知

当之前失败的端点恢复在线时收到通知。

要在 UI 中创建此自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并创建一个新的自动化。
2. 添加一个**状态改变**触发器。
3. 在**实体**中，选择您要监控的端点对应的 Gatus 二进制传感器。
4. 在**从**中，输入 `off`。
5. 在**到**中，输入 `on`。
6. 添加**发送通知消息**动作。
7. 在**目标**中，选择您设备的通知实体，例如 **My Phone**（`notify.my_phone`）。
8. 在**消息**中，输入 `Service {{ trigger.to_state.name }} is back online.`。


{% details "YAML 配置示例" %}

{% example %}
automation: |
  alias: "Notify when a Gatus endpoint recovers"
  triggers:
    - trigger: state
      entity_id: binary_sensor.my_gatus_endpoint
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        message: "Service {{ trigger.to_state.name }} is back online."
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 30 秒{% term polling "polling polls 轮询" %}一次您的 Gatus 实例。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

## 重新配置

如果您需要更新 Gatus 实例的连接详情（URL 或凭据），可以重新配置该集成：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 选择 **Gatus** 集成卡片。
3. 选择三点菜单 {% icon "mdi:dots-vertical" %}，然后选择**重新配置**。
4. 更新您的 Gatus 实例的 URL 或凭据。
5. 选择**提交**。

### 重新身份验证

如果您的 Gatus 实例的凭据失效，Home Assistant 会提示您重新进行身份验证：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 在通知或 Gatus 集成卡片上选择**重新配置**。
3. 输入更新后的用户名/密码或 API 密钥。
4. 选择**提交**。

## 已知限制

- 该集成显示最近一次健康检查的结果。Gatus 存储的历史结果无法作为实体使用。

## 故障排除

### 无法设置集成

#### 症状："无法连接"

设置表单显示错误，提示无法连接到您的 Gatus 实例。

#### 解决方法

1. 确认您的 Gatus 实例正在运行，并且可以从您的 Home Assistant 主机访问。
2. 检查您输入的 URL 是否正确，并包含协议和端口，例如 `http://gatus.local:8080`。
3. 如果 Gatus 位于反向代理之后或使用 HTTPS，请确保证书有效且 URL 完全匹配。
4. 检查您的防火墙规则，确认允许 Home Assistant 在配置的端口上访问 Gatus 主机。

#### 症状："身份验证无效"

设置表单显示错误，提示身份验证失败。

#### 解决方法

1. 如果使用 HTTP 基本身份验证，请验证用户名和密码是否正确。
2. 如果使用 API 密钥，请验证密钥是否有效且未过期。

### 实体不可用

如果实体在设置后变为不可用，说明 Home Assistant 在上次数据刷新期间无法访问您的 Gatus 实例。请检查您的网络连接，并确认 Gatus 实例仍在运行。一旦连接恢复，实体会自动恢复。

## 诊断

Gatus 集成支持[诊断数据收集](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)，以帮助排查问题。如果您在使用该集成时遇到问题，可以下载诊断信息，在报告问题时一并附上。

诊断数据包含该集成监控的所有 Gatus 端点的状态。它不包含身份验证凭据或敏感的连接参数。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
