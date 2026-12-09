---
description: 有关如何将网页抓取传感器集成到 Home Assistant 的说明。
ha_release: 0.31
ha_domain: scrape
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Scrape** 传感器 {% term integration %} 从网站抓取信息。该传感器会加载 HTML 页面，并允许你搜索和提取特定值。由于它不是像 [scrapy](https://scrapy.org/) 那样功能完整的网页抓取器，因此它适用于简单的网页，并且找到正确的部分可能很耗时。

同时支持 UI 和 [YAML 设置](#yaml-configuration)，而 YAML 提供额外的配置可能性。

{% include integrations/config_flow.md %}

{% note %}

Scrape 使用配置子条目来配置传感器。

1. 对于每个要从中抓取信息的资源，设置一次资源配置。
2. 对于要通过抓取网站创建的每个传感器，创建一个或多个配置子条目。

{% endnote %}

## YAML 配置

要使用 YAML 启用此 {% term integration %}，请将以下行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
scrape:
  - resource: https://www.home-assistant.io
    sensor:
      - name: "Current version"
        select: ".release-date"
```

{% configuration %}
resource:
  description: 包含值的资源或端点。必须使用 `resource` 和 `resource_template` 中的一项。
  required: true
  type: string
resource_template:
  description: 支持模板的、包含值的资源或端点。必须使用 `resource` 和 `resource_template` 中的一项。
  required: true
  type: template
method:
  description: 请求的方法。`POST` 或 `GET`。
  required: false
  type: string
  default: GET
payload:
  description: 随 POST 请求发送的负载。取决于服务，但通常以 JSON 形式组成。
  required: false
  type: string
payload_template:
  description: 支持模板的、随 POST 请求发送的负载。
  required: false
  type: template
verify_ssl:
  description: 验证端点的 SSL 证书。
  required: false
  type: boolean
  default: true
timeout:
  description: 定义等待端点数据的最大时间。
  required: false
  type: integer
  default: 10
authentication:
  description: HTTP 认证的类型。`basic` 或 `digest`。
  required: false
  type: string
username:
  description: 访问资源的用户名。
  required: false
  type: string
password:
  description: 访问资源的密码。
  required: false
  type: string
headers:
  description: 请求的标头。
  required: false
  type: [list, template]
params:
  description: 请求的查询参数。
  required: false
  type: [list, template]
scan_interval:
  description: 定义调用资源的频率（以秒为单位）。
  required: false
  type: integer
  default: 600
encoding:
  description: 如果共享数据的标头中未提供字符编码，则使用的字符编码。
  required: false
  type: string
  default: UTF-8
sensor:
  description: 要从共享数据创建的传感器列表。
  required: true
  type: map
  keys:
    name:
      description: 定义用于获取实体名称的模板。
      required: false
      type: template
    select:
      description: "定义要搜索的 HTML 标签。详情请查看 Beautifulsoup 的 [CSS 选择器](https://www.crummy.com/software/BeautifulSoup/bs4/doc/#css-selectors)。"
      required: true
      type: string
    attribute:
      description: 获取所选标签上某个属性的值。
      required: false
      type: string
    index:
      description: 定义要使用 CSS 选择器返回的哪个元素。
      required: false
      default: 0
      type: integer
    value_template:
      description: 定义用于获取传感器状态的模板。
      required: false
      type: template
    unique_id:
      description: 唯一标识此实体的 ID。如果可用，将与配置块的唯一 ID 组合。这允许从 Web 界面更改 `name`、`icon` 和 `entity_id`。
      required: false
      type: string
    icon:
      description: 定义实体图标的模板。
      required: false
      type: template
    availability:
      description: 定义用于获取实体 `available` 状态的模板。如果模板渲染失败，或返回 `True`、`"1"`、`"true"`、`"yes"`、`"on"`、`"enable"` 或非零数字，实体将为 `available`。如果模板返回任何其他值，实体将为 `unavailable`。如果未配置，实体将始终为 `available`。注意字符串比较不区分大小写；允许 `"TrUe"` 和 `"yEs"`。
      required: false
      type: template
      default: true
    unit_of_measurement:
      description: "定义传感器的测量单位（如果有）。设置 `device_class` 时，单位必须是[该设备类别列出的单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。这还会根据用户配置文件的数字格式设置显示值，并影响历史记录可视化中作为连续值的图形呈现。"
      required: false
      type: string
      default: None
    state_class:
      description: "传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。这还会根据用户配置文件的数字格式设置显示值，并影响历史记录可视化中作为连续值的图形呈现。"
      required: false
      type: string
      default: None
    picture:
      description: 定义传感器实体图片的模板。
      required: false
      type: template
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/sensor/#device-class)，更改 UI 上显示的设备状态和图标。它不会设置 `unit_of_measurement`。
      required: false
      type: device_class
      default: None
{% endconfiguration %}

{% include integrations/using_templates.md %}

## 示例

在本节中，你可以找到一些如何使用此传感器的实际示例。还提供了一个 [Jupyter notebook](https://nbviewer.jupyter.org/github/home-assistant/home-assistant-notebooks/blob/master/other/web-scraping.ipynb) 用于此示例，以便让你有更深入的了解。

### Home Assistant

当前版本的 Home Assistant 发布在[主页](/home-assistant/)上。

```yaml
scrape:
# Example configuration.yaml entry
  - resource: https://www.home-assistant.io
    sensor:
      - name: Release
        select: ".release-date"
```

### 可用的实现

从 {% my integrations title="**Settings** > **Devices & services**" %} 下的集成页面获取我们所有实现的计数。

```yaml
# Example configuration.yaml entry
scrape:
  - resource: https://www.home-assistant.io/integrations/
    sensor:
      - name: Home Assistant impl.
        select: 'a[href="#all"]'
        value_template: '{{ value.split("(")[1].split(")")[0] }}'
```

### 从标签中获取值

德国[联邦辐射防护局（Bundesamt für Strahlenschutz）](https://www.bfs.de/)发布了有关光学辐射的各种详细信息，包括 UV 指数。此示例获取德国某个地区的指数。

```yaml
# Example configuration.yaml entry
scrape:
  - resource: https://www.bfs.de/DE/themen/opt/uv/uv-index/prognose/prognose_node.html
    sensor:
      - name: Coast Ostsee
        select: "p"
        index: 19
        unit_of_measurement: "UV Index"
```

### IFTTT 状态

如果你在自动化中大量使用 [IFTTT](/home-assistant/integrations/ifttt/) Web 服务，并且对 [IFTTT 的状态](https://status.ifttt.com/)感到好奇，那么你可以在前端中显示 IFTTT 的当前状态。

```yaml
# Example configuration.yaml entry
scrape:
  - resource: https://status.ifttt.com/
    sensor:
      - name: IFTTT status
        select: ".component-status"
```

### 获取最新播客单集的文件 URL

如果你想获取你[最喜欢的播客](https://hasspodcast.io/)最新单集的文件 URL，以便将其传递给兼容的媒体播放器。

```yaml
# Example configuration.yaml entry
scrape:
  - resource: https://hasspodcast.io/feed/podcast
    sensor:
      - name: Home Assistant Podcast
        select: "enclosure"
        index: 1
        attribute: url
```

### 能源价格

此示例尝试获取电力的价格。

```yaml
# Example configuration.yaml entry
scrape:
  - resource: https://elen.nu/dagens-spotpris/se3-stockholm/
    sensor:
      - name: Electricity price
        select: ".text-lg.font-bold"
        index: 1
        value_template: '{{ value | replace (",", ".") | float }}'
        unit_of_measurement: "öre/kWh"
```
