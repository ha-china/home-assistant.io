---
description: 将事件记录到 Splunk。
ha_release: 0.13
ha_domain: splunk
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[Splunk](https://www.splunk.com/) 是一个用于搜索、监控和分析机器生成数据的数据平台。**Splunk** {% term integration %} 集成使用 [HTTP 事件收集器（HEC）](https://docs.splunk.com/Documentation/Splunk/latest/Data/UsetheHTTPEventCollector)功能，将所有 Home Assistant 状态变化发送到 Splunk 实例。

## 前提条件

- 一个可从 Home Assistant 通过网络访问的 Splunk 实例（版本 6.3 或更高）。
- 必须启用 HTTP 事件收集器（HEC）并创建令牌。要在 Splunk 中进行设置：
  1. 前往 **Settings**（设置）> **Data inputs**（数据输入）。
  2. 选择 **HTTP Event Collector**。
  3. 选择 **Global Settings**（全局设置），确保 HEC 已**启用**。
  4. 选择 **New Token**（新建令牌），并按照提示为 Home Assistant 创建令牌。
  5. 复制生成的令牌值，以便在下面的配置中使用。

{% include integrations/config_flow.md %}
{% configuration_basic %}
Token:
  description: "在您的 Splunk 实例中配置的 HTTP 事件收集器（HEC）令牌。"
Host:
  description: "您的 Splunk 实例的主机名或 IP 地址。"
Port:
  description: "您的 Splunk 实例上 HTTP 事件收集器的端口。"
Uses an SSL certificate:
  description: "是否使用 HTTPS 连接到您的 Splunk 实例。"
Verify SSL certificate:
  description: "是否验证您的 Splunk 实例的 SSL 证书。"
Name:
  description: "发送到 Splunk 的友好主机名，用于替代 HTTP 事件收集器的名称。"
{% endconfiguration_basic %}

## 过滤器

可选地，在您的 {% term "`configuration.yaml`" %} 文件中添加以下几行，以过滤哪些实体被发送到 Splunk：

{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry with entity filter
splunk:
  filter:
    include_domains:
      - sensor
      - binary_sensor
```

{% configuration %}
filter:
  description: 用于筛选包含在 Splunk 中或从 Splunk 中排除的实体的过滤器。默认为包含所有实体。([配置过滤器](#configuring-a-filter))
  required: false
  type: map
  keys:
    include_domains:
      description: 要包含的域。
      required: false
      type: list
    include_entity_globs:
      description: 包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    include_entities:
      description: 要包含的实体。
      required: false
      type: list
    exclude_domains:
      description: 要排除的域。
      required: false
      type: list
    exclude_entity_globs:
      description: 排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    exclude_entities:
      description: 要排除的实体。
      required: false
      type: list
{% endconfiguration %}

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 Splunk，可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
splunk:
  filter:
    include_domains:
      - alarm_control_panel
      - light
    include_entity_globs:
      - binary_sensor.*_occupancy
    exclude_entities:
      - light.kitchen_light
```

{% include common-tasks/filters.md %}

## 移除集成

要移除 Splunk 集成：

1. 从您的 {% term "`configuration.yaml`" %} 文件中移除 `splunk:` 部分。
2. 重启 Home Assistant。

已发送到您的 Splunk 实例的数据将保留在那里，并且仍可查询。
