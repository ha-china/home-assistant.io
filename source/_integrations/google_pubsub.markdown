---
description: Google Pub/Sub 集成的设置
ha_release: 0.88
ha_domain: google_pubsub
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Google Pub/Sub** {% term integration %} 允许您接入 Home Assistant 事件总线，并将事件发送到 [Google Cloud Pub/Sub](https://cloud.google.com/pubsub/docs/overview)。GCP 当前的[免费层](https://cloud.google.com/free/)应该允许您平均每 2 秒同步约 1 个事件（每月 200 万次调用）。

## 首次设置

这里假设您已经拥有一个 Google Cloud 项目。如果没有，请在 [Google Cloud Console](https://console.cloud.google.com/projectcreate) 中创建一个。

在 [Google Cloud API Console](https://console.cloud.google.com/cloudpubsub/topicList) 中创建一个 Google Pub/Sub 主题。主题名称将类似于 `projects/project-198373/topics/topic-name`。只需记下最后一部分（您选择的名称）：`topic-name`。

接下来，您需要在 [Google Cloud API Console](https://console.cloud.google.com/apis/credentials/serviceaccountkey) 中创建一个服务账号（Service Account）密钥。

- 选择新建 "New Service Account"，为其命名，并将密钥类型保留为 JSON
- 选择角色：Pub/Sub Publisher 

这会将服务账号 JSON 密钥下载到您的计算机上。请勿与任何人分享此文件。将该文件放在您的 Home Assistant 配置文件夹中。

## 配置

将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
google_pubsub:
  project_id: YOUR_PROJECT_ID
  topic_name: YOUR_TOPIC_NAME
  credentials_json: CREDENTIALS_FILENAME
```

{% configuration %}
project_id:
  description: 来自 Google 控制台的项目 ID（类似于 `words-2ab12`）。
  required: true
  type: string
topic_name:
  description: Pub/Sub [相对](https://cloud.google.com/pubsub/docs/admin#resource_names)主题名称（类似于 `hass`）。
  required: true
  type: string
credentials_json:
  description: Google 服务账号 JSON 文件的文件名。
  required: true
  type: string
filter:
  description: 为 Google Cloud Pub/Sub 过滤域和实体。（[配置过滤器](#configure-filter)）
  required: true
  type: map
  keys:
    include_domains:
      description: 要包含的域列表（例如，`light`）。
      required: false
      type: list
    exclude_domains:
      description: 要排除的域列表（例如，`light`）。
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

{% important %}
如果不过滤域或实体，每个事件都会被发送到 Google PubSub，从而很快达到免费层的限制。请务必填写此配置参数，或者订阅 Google Cloud 付费服务。
{% endimportant %}

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 `Google Pub/Sub`，您可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
google_pubsub:
  project_id: YOUR_PROJECT_ID
  topic_name: YOUR_TOPIC_NAME
  credentials_json: CREDENTIALS_FILENAME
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

### 使用 Google Cloud Function 保存数据

要将您的数据自动保存到 BigQuery，请按照[此处的说明](https://github.com/timvancann/home-assistant-pubsub-cloud-function)操作。GCP 当前的[免费层](https://cloud.google.com/free/)应该允许您存储最多 10GB 的数据。
