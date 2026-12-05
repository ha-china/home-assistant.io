---
description: Azure Data Explorer 集成的设置
ha_release: 2024.6
ha_domain: azure_data_explorer
related:
  - docs: /docs/configuration/
---

[Azure Data Explorer](https://azure.microsoft.com/en-us/services/data-explorer/) 是一个高性能的时序数据库、查询引擎和仪表盘工具。Home Assistant 的 **Azure Data Explorer** {% term integration %} 允许您接入 Home Assistant 事件总线，并将事件转发到 Azure Data Explorer 以进行分析和仪表盘展示。之后，数据可以在构建仪表盘、PowerBi 和 Grafana 等工具中查看。

## 前提条件

在将 Azure Data Explorer 添加到 Home Assistant 之前，您需要设置一个 Azure 账户、创建服务主体（Service Principal）、创建集群并添加数据库。

### 创建免费的 Azure 账户

创建一个[免费的 Azure 账户](https://azure.microsoft.com/)。系统会要求您提供信用卡信息，但此处创建的所有资源都是免费的。

### 创建服务主体（Service Principal，应用注册）

为了让 Home Assistant 与 Azure Data Explorer 进行身份验证，它需要一个*服务主体*。
1. 要创建服务主体，请按照[创建 Microsoft Entra 应用注册](https://docs.microsoft.com/en-us/azure/data-explorer/provision-azure-ad-app)指南中的步骤 1-7 操作。
2. 复制以下值以备后用：
   - 应用程序（客户端）ID：来自应用注册概览页面
   - 目录（租户）ID：来自应用注册概览页面
   - 机密值：来自步骤 1.7 中创建机密时

### 创建免费的 Azure Data Explorer 集群和数据库

创建 Azure Data Explorer 集群有两种方式：**即用即付（PAYG）**或**免费**。
要创建付费集群，请按照 [Microsoft 快速入门指南](https://docs.microsoft.com/en-us/azure/data-explorer/create-cluster-database-portal)中的说明操作。
不过，Microsoft 已推出了免费方案，本指南将介绍如何设置免费的 Azure Data Explorer 集群和数据库：

**即用即付**和**免费**版本之间存在一些差异：

| 功能         | 即用即付集群           | 免费集群                    |
| --------------- | ---------------------- | ------------------------------- |
| 数据摄取       | 流式和队列         | 仅队列（目前）         |
| 集群大小    | 完全可扩展         | 4 vCPU、8 GB 内存、约 100 GB 数据 |

1. 前往 [aka.ms/kustofree](https://aka.ms/kustofree)。
2. 前往 **My Cluster**。
3. 选择 **Create Cluster**。
4. 为集群和数据库命名。
5. 复制**数据库名称**以备后用。
6. 勾选**条款和条件**（阅读之后）并选择 **Create Cluster**。
   - 一分钟内，您就会拥有一个就绪的 Azure Data Explorer 集群。
7. 数据库创建完成后，从页面顶部复制**数据摄取 URI**。

### 创建 Azure 数据表

1. 前往 [aka.ms/kustofree](https://aka.ms/kustofree)。
2. 前往 **Query**。
3. 逐条编写并执行以下语句，将 <> 之间的占位内容替换为之前复制的值（包括括号）。

```KQL
// Give the Service Principal write access to the database
.add database ['<databasename>'] ingestors ('aadapp=<ApplicationID>;<DirectoryID>');

// Give the Service Principal read access to the database (used for connectivity checks)
.add database ['<databasename>'] viewers ('aadapp=<ApplicationID>;<DirectoryID>');

// Create a table for the data to be ingested into (replace the name and copy inserted *name* for later use)
.create table ['<name_to_be_replaced>'] (entity_id: string, state: string, attributes: dynamic, last_changed: datetime, last_updated: datetime, context: dynamic)

// Creat a mapping from the incoming JSON to the table and columns just created (replace the name with the table name from the previous step)
.create table ['<name_to_be_replaced>'] ingestion json mapping 'ha_json_mapping' '[{"column":"entity_id","path":"$.entity_id"},{"column":"state","path":"$.state"},{"column":"attributes","path":"$.attributes"},{"column":"last_changed","path":"$.last_canged"},{"column":"last_updated","path":"$.last_updated"},{"column":"context","path":"$.context"}]'
```

以下是一个使用免费集群的示例，供参考：

```KQL
.add database ['HomeAssistant'] ingestors ('aadapp=b5253d02-c8f4-1234-a0f0-818491ba2a1f;72f123bf-86f1-41af-91ab-2d7cd011db93');

.add database ['HomeAssistant'] viewers ('aadapp=b5253d02-c8f4-1234-a0f0-818491ba2a1f;72f123bf-86f1-41af-91ab-2d7cd011db93');

.create table ['raw'] (entity_id: string, state: string, attributes: dynamic, last_changed: datetime, last_updated: datetime, context: dynamic)

.create table ['raw'] ingestion json mapping 'ha_json_mapping' '[{"column":"entity_id","path":"$.entity_id"},{"column":"state","path":"$.state"},{"column":"attributes","path":"$.attributes"},{"column":"last_changed","path":"$.last_canged"},{"column":"last_updated","path":"$.last_updated"},{"column":"context","path":"$.context"}]'
```

{% include integrations/config_flow.md %}

如果使用免费集群，请在表单中勾选 **Use Queueing client**。

流程完成后，Home Assistant 就会将数据发送到 Azure Data Explorer。

默认情况下，Home Assistant 在发送前会缓冲 5 秒，而 Azure Data Explorer 中的批处理策略会进一步按默认设置进行批量处理。

## 筛选器

（可选）您可以在 {% term "configuration.yaml" %} 文件中添加以下几行，以筛选摄取到 Azure Data Explorer 的数据：

```yaml
# Example configuration.yaml entry
azure_data_explorer:
  filter:
    include_domains:
    - homeassistant
    - light
    - media_player
```

{% configuration %}
filter:
  description: 为 Data Explorer 筛选域和实体。([配置筛选器](#configure-filter))
  required: true
  type: map
  default: 包含所有域中的所有实体
  keys:
    include_domains:
      description: 要包含的域列表（例如 `light`）。
      required: false
      type: list
    exclude_domains:
      description: 要排除的域列表（例如 `light`）。
      required: false
      type: list
    include_entity_globs:
      description: 包含所有匹配所列模式的实体（例如 `sensor.weather_*`）。
      required: false
      type: list
    exclude_entity_globs:
      description: 排除所有匹配所列模式的实体（例如 `sensor.weather_*`）。
      required: false
      type: list
    include_entities:
      description: 要包含的实体列表（例如 `light.attic`）。
      required: false
      type: list
    exclude_entities:
      description: 要包含的实体列表（例如 `light.attic`）。
      required: false
      type: list
{% endconfiguration %}

{% warning %}
如果不筛选域或实体，每个事件都会被发送到 Azure Data Explorer。
{% endwarning %}

### 配置筛选器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 `Azure Data Explorer`，您可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
azure_data_explorer:
  filter:
    include_domains:
      - alarm_control_panel
      - light
    include_entity_globs:
      - binary_sensor.*_occupancy
    exclude_entities:
      - light.kitchen_light
```

筛选器的应用规则如下：

1. 无包含也无排除 - 通过所有实体。
2. 有包含，无排除 - 仅包含指定的实体。
3. 有排除，无包含 - 仅排除指定的实体。
4. 同时有包含和排除：
   - 指定了要包含的域和/或 glob 模式：
      - 如果域被包含，且实体未被排除或不匹配排除的 glob 模式，则通过。
      - 如果实体匹配包含的 glob 模式，且不匹配任何排除条件（域、glob 模式或所列实体），则通过。
      - 如果域未被包含，glob 模式不匹配，且实体未被包含，则不通过。
   - 指定了要排除的域和/或 glob 模式，且包含中未列出域或 glob 模式
      - 如果域被排除且实体未被包含，则不通过。
      - 如果实体匹配排除的 glob 模式且实体未被包含，则不通过。
      - 如果实体不匹配任何排除条件（域、glob 模式或所列实体），则通过。
   - 包含和排除均未指定域或 glob 模式
      - 如果实体被包含，则通过（如上面的第 2 条）。
      - 如果实体同时匹配包含和排除模式，则忽略该实体的排除设置。


## 使用 Azure Data Explorer

设置完成后，数据就会被发送到 Azure Data Explorer，您可以开始探索您的数据了。
以下是一些帮助您学习如何使用 Azure Data Explorer 的资源：

- MS Learn：[https://aka.ms/learn.kql](https://aka.ms/learn.kql)、[https://aka.ms/learn.adx](https://aka.ms/learn.adx)
- YouTube：[Microsoft Azure Data Explorer 官方 YouTube 频道](https://www.youtube.com/channel/UCPgPN-0DLaImaaDR_TtKR8A)
- 博客：[Microsoft Data Explorer 官方博客](https://techcommunity.microsoft.com/t5/azure-data-explorer-blog/bg-p/AzureDataExplorer)
