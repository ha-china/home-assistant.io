---
description: 将数据和事件发送到 Apache Kafka。
ha_release: 0.97
ha_domain: apache_kafka
---

**Apache Kafka** {% term integration %} 会将所有状态变化发送到
[Apache Kafka](https://kafka.apache.org/) 主题。

Apache Kafka 是一个实时数据管道，可以读取和写入数据流。它
将数据安全地存储在分布式、可复制、容错的集群中。

要在您的安装中使用 **Apache Kafka** {% term integration %}，请在您的
`configuration.yaml` 文件中添加以下内容：

```yaml
apache_kafka:
  ip_address: localhost
  port: 9092
  topic: home_assistant_1
```

{% configuration %}
ip_address:
  description: Apache Kafka 集群的 IP 地址或主机名。
  required: true
  type: string
port:
  description: 要使用的端口。
  required: true
  type: integer
username:
  description: Apache Kafka 集群用于 SASL 身份验证的用户名。仅在使用 `SASL_SSL` 安全协议时需要。
  required: false
  type: string
password:
  description: Apache Kafka 集群用于 SASL 身份验证的密码。仅在使用 `SASL_SSL` 安全协议时需要。
  required: false
  type: string
security_protocol:
  description: 用于与 broker 通信的安全协议。使用 `SSL` 表示安全连接，或使用 `SASL_SSL` 表示带 SASL 身份验证的安全连接。（仅支持 `SASL_PLAINTEXT` SASL 机制）
  required: false
  default: PLAINTEXT
  type: string
topic:
  description: 要发送数据到的 Kafka 主题。
  required: true
  type: string
filter:
  description: 用于包含/排除实体的过滤器。（[配置过滤器](#configure-filter)）
  required: false
  type: map
  keys:
    include_domains:
      description: 要包含的域。
      required: false
      type: list
    include_entity_globs:
      description: 包含所有匹配所列模式的实体。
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
      description: 排除所有匹配所列模式的实体。
      required: false
      type: list
    exclude_entities:
      description: 要排除的实体。
      required: false
      type: list
{% endconfiguration %}

## 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体被暴露给 `Apache Kafka`，您可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
apache_kafka:
  ip_address: localhost
  port: 9092
  topic: home_assistant_1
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
