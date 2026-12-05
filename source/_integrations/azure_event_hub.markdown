---
description: Azure Event Hub 集成的设置
ha_release: 0.94
ha_domain: azure_event_hub
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Azure Event Hub** {% term integration %} 允许您接入 Home Assistant 事件总线，并将事件发送到 [Azure Event Hub](https://azure.microsoft.com/products/event-hubs/) 或 [Azure IoT Hub](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-messages-read-builtin)。

## 首次设置

这里假设您已经拥有 Azure 账户。如果没有，请[在此处](https://azure.microsoft.com/free/)创建一个免费账户。

您需要创建一个 Event Hub 命名空间，并在该命名空间中创建一个 Event Hub，可以按照[此指南](https://learn.microsoft.com/azure/event-hubs/event-hubs-create)操作。或者，您也可以直接部署包含命名空间和 Event Hub 的 ARM 模板，[从这里](https://github.com/Azure/azure-quickstart-templates/tree/master/quickstarts/microsoft.eventhub/event-hubs-create-event-hub-and-consumer-group)获取。

然后，您必须为 Event Hub 创建一个具有 'Send'（发送）权限的共享访问策略（Shared Access Policy），或者使用命名空间中的 RootManageAccessKey（该密钥具有额外的权限，包括管理事件中心和侦听，这些权限在此用途中并不需要）。有关事件中心安全性的更多详细信息，请[前往此处](https://learn.microsoft.com/azure/event-hubs/authenticate-shared-access-signature)。

一旦您获得了命名空间、实例、共享访问策略的名称以及该策略的密钥，就可以设置集成本身了。

另一种方法是使用连接字符串和实例名称，其获取方式与共享访问策略相同，也可以为 IoT Hub 中的设备获取（与 Event Hub 兼容的连接字符串）。对于 IoT Hub，您需要将设备 ID 作为实例名称。

最后需要考虑的是，您希望集成以多长的间隔批量向您的中心发送消息，这是通过 `send_interval` 设置的，默认为 5 秒。由于此组件以异步方式运行，因此无法保证发送会准时进行，而且由于您的 Home Assistant 可能非常繁忙、有大量事件发生，它可能会丢弃一些超过 20 秒加上 `send_interval` 的旧事件。

{% include integrations/config_flow.md %}

您可以通过 {% term "`configuration.yaml`" %} 设置[过滤器](#filter-configuration)。

{% warning %}
不过滤域名或实体将会把每个事件都发送到 Azure Event Hub，从而占用大量空间和带宽。
{% endwarning %}

{% note %}
Event Hub 的保留时间最多为 7 天，如果您不捕获或使用这些事件，它们将自动从 Event Hub 中删除，默认保留时间为 1 天。
{% endnote %}

### 过滤器配置

默认情况下，不会排除任何实体。要限制哪些实体被暴露给 `Azure Event Hub`，您可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
azure_event_hub:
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

{% configuration %}
filter:
  description: 为 Event Hub 过滤域名和实体。
  required: false
  type: map
  default: 包含所有域名的所有实体
  keys:
    include_domains:
      description: 要包含的域名列表（例如，`light`）。
      required: false
      type: list
    exclude_domains:
      description: 要排除的域名列表（例如，`light`）。
      required: false
      type: list
    include_entity_globs:
      description: 包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    exclude_entity_globs:
      description: 排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    include_entities:
      description: 要包含的实体列表（例如，`light.attic`）。
      required: false
      type: list
    exclude_entities:
      description: 要包含的实体列表（例如，`light.attic`）。
      required: false
      type: list
{% endconfiguration %}

## 在 Azure 中使用数据

有几种方法可以将进入 Event Hub 的数据流式传输到 Azure 中的存储，最简单的方法是使用内置的 Capture（捕获）功能，它允许您将数据捕获到 Azure Blob Storage 或 Azure Data Lake 存储，[详情请见此处](https://learn.microsoft.com/azure/event-hubs/event-hubs-capture-overview)。

通过 [Azure Stream Analytics 作业](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-define-inputs#stream-data-from-event-hubs)，还可以使用 Azure 中（以及外部）的其他存储，例如 [Cosmos DB](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-documentdb-output)、[Azure SQL DB](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-sql-output-perf)、[Azure Table Storage](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-define-outputs)、自定义写入 [Azure Blob Storage](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-custom-path-patterns-blob-storage-output) 以及 [Topic 和队列](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-quick-create-portal#configure-job-output)。

在分析方面，Event Hub 可以直接输入到 [Azure Databricks Spark](https://learn.microsoft.com/azure/databricks/structured-streaming/streaming-event-hubs)、[Azure Time Series Insights](https://learn.microsoft.com/azure/time-series-insights/how-to-ingest-data-event-hub) 和 [Microsoft Power BI](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-real-time-fraud-detection)。

在 Azure 中使用数据的最后一种方法是将 Azure Function 连接到 Event Hub，使用 [Event Hub 触发器绑定](https://learn.microsoft.com/azure/azure-functions/functions-bindings-event-hubs)。
