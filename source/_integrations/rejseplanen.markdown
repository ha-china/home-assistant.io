---
description: 在 Home Assistant 中集成丹麦 Rejseplanen 时刻表数据的说明。
ha_release: 0.88
ha_domain: rejseplanen
related:
  - url: https://labs.rejseplanen.dk/hc/en-us/articles/21553113674909-Adgang-til-data-fra-Labs
    title: Rejseplanen Labs
---

**Rejseplanen** {% term integration "integration 集成" %} 使用来自 [Rejseplanen](https://www.rejseplanen.dk/) 的时刻表数据，为您提供丹麦公共交通的出行详情。

设置时，该集成会使用您的 API 密钥连接到 Rejseplanen 云端 API。然后，您可以为每个要监控的站点添加一个设备，每个站点设备都会提供下一班次出发信息的传感器实体。

{% important %}
为符合 Home Assistant 标准，传感器上先前可用的额外属性已被移除。
{% endimportant %}

## 前提条件

要使用此集成，您需要一个 Rejseplanen API 密钥：

1. 访问 [Rejseplanen API 申请表单](https://labs.rejseplanen.dk/hc/da/requests/new)。
2. 申请时选择 **Private user**（私人用户）。
3. 填写表单并提交您的申请。
4. 您将通过电子邮件收到 API 密钥。

私人 API 密钥每月允许最多 50,000 次 API 调用，足以通过定期轮询监控多个站点。

{% include integrations/config_flow.md %}

在设置过程中，系统会要求您提供以下信息：

{% configuration_basic %}
API key:
  description: 由 Rejseplanen.dk 提供的 API 密钥。它用于验证所有 API 请求，并决定您的访问级别和速率限制。
{% endconfiguration_basic %}

{% note %}
Rejseplanen 仅支持单个集成条目。要使用其他 API 密钥，请移除该集成并重新设置。
{% endnote %}

## 从 YAML 配置迁移

如果您之前通过 {% term "`configuration.yaml`" %} 配置了 Rejseplanen，则无法自动导入。Rejseplanen 现在需要 API 密钥，而 YAML 配置中并未提供。

1. 通过 UI 设置集成以提供您的 API 密钥，然后为每个要监控的位置[添加站点](#adding-a-stop)。
2. 从 {% term "`configuration.yaml`" %} 文件中移除 `sensor:` 下的 `rejseplanen` 条目。
3. [重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

{% my repairs title="**Settings** > **System** > **Repairs**" %} 下的修复问题会提醒您移除 YAML 配置。

## 添加站点

每个要监控的站点都作为单独的设备添加。使用 API 密钥设置集成后，为每个要跟踪的位置添加一个站点：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Rejseplanen**。
2. 选择 **Add stop**（添加站点）。
3. 输入站点的详细信息。只有站点 ID 是必填项。各选项将在这些步骤之后说明。
4. 选择 **Submit**（提交）。
   - 结果：集成会立即开始监控该站点，并为下一班次出发创建传感器实体。

添加站点时，系统会要求您提供以下信息：

{% configuration_basic %}
Stop ID:
  description: 要监控的站点或车站的唯一标识符。有关如何获取此值，请参阅[查找站点 ID](#finding-a-stop-id)。
Name:
  description: 此站点的可选名称。该名称用于设备和实体名称中。默认为 **Unknown stop**（未知站点），因此请为每个站点指定自己的名称，以便轻松区分您的设备和实体。
Direction:
  description: 一个可选的筛选器，仅显示开往特定目的地的班次。留空则显示所有班次。您可以添加多个方向，且每个值必须与 Rejseplanen API 返回的内容完全一致（区分大小写）。请参阅[查找方向值](#finding-direction-values)。
Departure type:
  description: 一个可选的筛选器，仅显示特定类型的班次，例如 S-tog（市郊列车）、公交车或地铁。您可以选择多种类型。留空则显示该站点可用的所有班次类型。所有选项请参阅[班次类型](#departure-types)。
{% endconfiguration_basic %}

## 查找站点 ID

站点 ID 是每个公共交通站点或车站的唯一标识符。您可以通过文本搜索或坐标来查找。

### 按名称或位置搜索

1. 打开网页浏览器并访问以下 URL：

   ```text
   https://www.rejseplanen.dk/api/location.name?input=<search_term>&accessId=<YOUR_API_KEY>
   ```

2. 将 `<search_term>` 替换为您的站点名称（例如 "Roskilde St." 或 "Copenhagen Airport"）。
3. 将 `<YOUR_API_KEY>` 替换为您的 Rejseplanen API 密钥。
4. 在 XML 响应中查找您的站点，并找到 `extId` 属性。这就是您的站点 ID。

#### 搜索 "Roskilde St." 的示例

```text
https://www.rejseplanen.dk/api/location.name?input=Roskilde%20St.&accessId=YOUR_API_KEY
```

响应中包含与您的搜索匹配的站点。在此示例中，站点 ID 为 `8600617`。您可以在 `StopLocation` 元素的 `extId` 属性中看到它。

{% details "XML 响应示例" %}

```xml
<LocationList
  xmlns="http://hacon.de/hafas/proxy/hafas-proxy"
  serverVersion="2.49.1"
  dialectVersion="2.45-Rejseplanen"
  requestId="r2gm7s2iiist82wg">
  <TechnicalMessages>
    <TechnicalMessage key="requestTime">
      2025-06-16 11:53:58
    </TechnicalMessage>
    <TechnicalMessage key="backendInfo">
      ttp=16601#16676 plancode0=72z27 planid=1749820065
      planid0=1749820065 planid_adr=1746438686 plancode_adr=52iz0
      planid_poi=1746518115 plancode_poi=538ad
      srvv=5.45.Rejseplanen.17.3.12 (customer/hcudk/release/2025.2.0.3)
      [2025-04-21] tlibv=TRFVER: rel/dk/11.00.8 2025-02-10 16:37:34
      +0100 Rejsekort v11.0.8 jno=1
    </TechnicalMessage>
  </TechnicalMessages>
  <StopLocation
    id="A=1@O=Roskilde St.@X=12088550@Y=55639093@U=86@L=8600617@..."
    extId="8600617"
    isMainMast="true"
    name="Roskilde St."
    lon="12.08855"
    lat="55.639093"
    weight="22212"
    products="239"
    minimumChangeDuration="PT5M">
    ...
  </StopLocation>
  ...
</LocationList>
```

{% enddetails %}

### 按坐标搜索

1. 在 [OpenStreetMap](https://www.openstreetmap.org) 上找到您的位置。
2. URL 中会显示坐标（例如：`#map=18/56.15756/10.20674`）。
3. 访问以下 URL：

   ```text
   https://www.rejseplanen.dk/api/location.nearbystops?originCoordLong=<longitude>&originCoordLat=<latitude>&maxNo=10&accessId=<YOUR_API_KEY>
   ```

4. 将坐标和 API 密钥替换为您的值。
5. 响应会显示距离您位置最近的 10 个站点。找到您想要的站点，并使用其 `extId` 作为站点 ID。

#### 搜索 Roskilde 附近站点的示例

```text
https://www.rejseplanen.dk/api/location.nearbystops?originCoordLong=12.088367&originCoordLat=55.637912&maxNo=10&accessId=YOUR_API_KEY
```

结果：

{% details "XML 响应示例" %}

```xml
<LocationList
  xmlns="http://hacon.de/hafas/proxy/hafas-proxy"
  serverVersion="2.49.1"
  dialectVersion="2.45-Rejseplanen"
  requestId="m54u7sm8gq4pww8x">
  <TechnicalMessages>
    <TechnicalMessage key="requestTime">
      2025-06-16 12:28:27
    </TechnicalMessage>
    <TechnicalMessage key="backendInfo">
      ttp=16601#16676 plancode0=72z27 planid=1749820065
      planid0=1749820065 planid_adr=1746438686 plancode_adr=52iz0
      planid_poi=1746518115 plancode_poi=538ad srvv=5.45.Rejseplanen
      (customer/hcudk/release/2025.2.0.3) [2025-04-21]
      tlibv=TRFVER: rel/dk/11.00.8 2025-02-10 16:37:34 +0100
      Rejsekort v11.0.8 jno=1
    </TechnicalMessage>
  </TechnicalMessages>
  <StopLocation
    id="A=1@O=Roskilde St. (togbus)@X=12088388@Y=55637826@U=86@L=8651617@"
    extId="8651617"
    name="Roskilde St. (togbus)"
    lon="12.088388"
    lat="55.637826"
    weight="1563"
    dist="10"
    products="8"
    minimumChangeDuration="PT5M">
    ...
  </StopLocation>
  <StopLocation
    id="A=1@O=Roskilde St. (togbus)@X=12088334@Y=55637799@U=86@L=8650617@"
    extId="8650617"
    name="Roskilde St. (togbus)"
    lon="12.088334"
    lat="55.637799"
    weight="1563"
    dist="13"
    products="8"
    minimumChangeDuration="PT5M">
    ...
  </StopLocation>
</LocationList>
```

{% enddetails %}

在列表中找到您想要的站点，并使用 `extId` 属性作为您的站点 ID。在此示例中，您可以看到两个站点：`8651617` 和 `8650617`。

## 查找方向值

要按方向筛选，您需要该站点可用的确切方向值。这些值来自 API 响应中的 `direction` 属性。

1. 打开网页浏览器并访问以下 URL：

   ```text
   https://www.rejseplanen.dk/api/departureBoard?id=<YOUR_STOP_ID>&accessId=<YOUR_API_KEY>
   ```

2. 将 `<YOUR_STOP_ID>` 替换为您的站点 ID（请参阅[查找站点 ID](#finding-a-stop-id)）。
3. 将 `<YOUR_API_KEY>` 替换为您的 Rejseplanen API 密钥。
4. 在 XML 响应中，找到每个 `Departure` 元素上的 `direction` 属性。这些就是您的站点可用的方向值。

   {% details "XML 响应示例" %}

   ```xml
   <DepartureBoard>
     <Departure name="1A" type="BUS" direction="Nørrebro St." ... />
     <Departure name="2C" type="BUS" direction="Airport" ... />
     <Departure name="S" type="S" direction="København H" ... />
   </DepartureBoard>
   ```

   {% enddetails %}

5. 在方向筛选器中使用 `direction` 属性中的确切文本。例如，要仅显示开往 "Nørrebro St." 的班次，请输入 `Nørrebro St.`（区分大小写）。
   - 设置完成后，下一班次的方向将通过 **Towards**（开往）传感器公开。

### 班次类型

您可以按以下班次类型筛选站点：

- **城市公交车**（`bus`）：常规城市公交服务
- **快速公交车**（`express_bus`）：长途或高速公交服务
- **渡轮**（`ferry`）：渡轮服务
- **灵活交通**（`flexible_bus`）：按需或灵活公交服务
- **航班**（`flight`）：航班（如有提供）
- **InterCity 列车**（`ic`）：IC 和 IB 长途列车
- **InterCity Lyn 列车**（`icl`）：快速列车（ICL、ICL-X、ICL+）
- **轻轨**（`letbane`）：轻轨或有轨电车服务（Letbanen）
- **地铁**（`metro`）：地铁服务
- **夜间及特殊公交车**（`night_bus`）：夜间公交和其他特殊公交服务
- **区域列车**（`re`）：区域列车（Re、RA、RX）
- **S-tog 列车**（`s_tog`）：S-tog 列车（哥本哈根市郊铁路）
- **长途列车**（`tog`）：EC、IR、ICE、SJ 及其他长途列车

## 支持的功能

### 传感器

添加站点后，集成会基于下一班次出发创建以下传感器实体：

- **Line**（线路）（`sensor.<stop_name>_line`）：下一班次出发的线路编号或名称
- **Departing in**（出发时间）（`sensor.<stop_name>_departing_in`）：下一班次出发的时间戳
- **Delayed by**（延误）（`sensor.<stop_name>_delayed_by`）：班次延误的分钟数，准点则为 0
- **Towards**（开往）（`sensor.<stop_name>_towards`）：下一班次出发的目的地或方向
- **Departing from track**（出发站台）（`sensor.<stop_name>_departing_from_track`）：轨道或站台编号（如有）
- **Number of departures**（班次数量）（`sensor.<stop_name>_number_of_departures`）：符合您筛选条件的即将出发的班次数量

这些传感器不会添加额外的状态属性。

## Rejseplanen 自动化示例

该集成默认每 5 分钟轮询一次班次数据。您可以使用自动化在特定时间更频繁地更新传感器。在此之前，请关闭自动更新，以免默认轮询与您的自动化同时运行（请参阅[数据更新](#data-updates)）。

该集成通过单个请求获取所有站点的班次数据，因此刷新一个传感器会刷新所有站点。因此，以下示例仅更新单个传感器。

### 自动化：高峰时段更频繁的更新

此示例在早高峰时段（7:00–9:00）每 2 分钟更新一次传感器，并在典型通勤时间前的最后 5 分钟内每分钟更新一次。

- **触发器**：
  - 时间模式，每 2 分钟
  - 时间，在 08:55、08:56、08:57、08:58 和 08:59
- **条件**：时间，介于 07:00 和 09:00 之间
- **动作**：Home Assistant Core Integration：更新实体

{% details "YAML 示例：高峰时段更频繁的更新" %}

```yaml
automation:
  - alias: "Peak hour frequent departure updates"
    triggers:
      - trigger: time_pattern
        minutes: "/2"
      - trigger: time
        at:
          - "08:55:00"
          - "08:56:00"
          - "08:57:00"
          - "08:58:00"
          - "08:59:00"
    conditions:
      - condition: time
        after: "07:00:00"
        before: "09:00:00"
    actions:
      - action: homeassistant.update_entity
        data:
          entity_id:
            - sensor.my_station_departing_in
```

{% enddetails %}

### 自动化：通过按钮按需更新

此示例在您按下仪表盘按钮时刷新班次数据。该按钮是一个输入按钮 {% term helper "helper 辅助元素" %}，您可以在 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} 下单独创建。此示例使用实体 ID 为 `input_button.refresh_departures` 的辅助元素。

- **触发器**：仪表盘按钮被按下
- **动作**：Home Assistant Core Integration：更新实体

{% details "YAML 示例：通过按钮按需更新" %}

```yaml
automation:
  - alias: "Refresh departures on button press"
    triggers:
      - trigger: state
        entity_id: input_button.refresh_departures
    actions:
      - action: homeassistant.update_entity
        data:
          entity_id:
            - sensor.my_station_departing_in
```

{% enddetails %}

{% important %}
请注意 API 速率限制（私人密钥每月 50,000 次调用）。频繁更新可能会很快耗尽您的配额。请监控您的使用情况并调整更新间隔。
无论配置了多少个站点，每次数据更新都使用一次 API 调用。
{% endimportant %}

## 数据更新

该集成默认每 5 分钟从 Rejseplanen API {% term polling "polling 轮询" %}一次班次数据。

如果您想自行管理轮询，例如在一天中的不同时段以不同频率更新传感器，请先关闭自动更新。否则，默认的 5 分钟轮询会与您自己的更新同时继续进行，并消耗更多每月 API 配额：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Rejseplanen**。
2. 在集成条目旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **System options**（系统选项）。
3. 关闭 **Enable polling for changes**（启用更改轮询）。

有关按自己的计划更新实体的更多信息，请参阅[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

## 已知限制

- 传感器实体仅显示下一班次出发。无法获取包含所有详细信息的即将出发班次的完整列表。要查看有多少即将出发的班次符合您的筛选条件，请查看 **Number of departures**（班次数量）传感器。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
