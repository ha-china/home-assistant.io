---
description: 在地图上显示您家附近的事件（如地震和森林火灾），并在自动化中使用它们。
ha_release: 0.78
ha_domain: geo_location
---

**地理位置（Geolocation）**{% term integration %}为您的家附近的真实世界事件提供实体（entity），例如天气事件、森林火灾或地震。每个实体都有坐标以及到该集成所监测位置（通常是您的家）的距离。这使您可以在地图上查看它，并在自动化中对其做出反应。

{% include integrations/building_block_integration.md %}

## 关于地理位置实体

每个地理位置实体代表集成数据源中的一个事件，例如一次地震或一场森林火灾。地理位置实体是临时的，因此您无法提前选择某个特定实体。例如，尚未发生的地震没有对应的实体。地理位置实体也不属于任何设备（device），因此您不会在设备页面上找到它们。

要选择地理位置实体，您需要使用集成的来源（source）：集成添加到其所有地理位置实体上的一个短名称。地图卡片和地理位置触发器（trigger）使用来源一次性选择某个集成的所有事件。有关每个集成的来源，请参阅[提供地理位置实体的集成](#integrations-that-provide-geolocation-entities)。

## 在仪表盘上显示地理位置事件

要在地图上查看事件，请添加一个提供地理位置实体的集成。事件会显示在**地图**仪表盘上，您也可以使用地图卡片在自己的仪表盘上显示它们。

1. 从[提供地理位置实体的集成](#integrations-that-provide-geolocation-entities)列表中添加一个集成。
   - GDACS、GeoJSON 和 GeoNet NZ Quakes 可在{% my integrations title="**设置** > **设备与服务**" %}中添加。
   - 其他集成需要在您的{% term "`configuration.yaml`" %}文件中设置。请按照集成页面上的步骤操作。
2. 在设置过程中，选择您想查看的事件，例如，通过设置围绕您家的半径。可用的筛选条件取决于集成。
3. 要查看事件，请在侧边栏中选择**地图**。
   - 结果：地图会显示符合您筛选条件的事件。
   - 当数据源中出现新事件时，集成会为其创建一个实体，并显示在地图上。当事件不再出现在数据源中时，集成会移除该实体。
   - 如果没有匹配的事件，地图上不会显示任何事件。
4. 可选：要在您自己的仪表盘上显示事件，请添加一个地图卡片：
   1. 在您的仪表盘中[添加地图卡片](/home-assistant/dashboards/map/#adding-the-map-card-to-a-dashboard)。
   2. 在卡片设置中，在**地理位置来源**下，选择该集成的来源。
      - 每个集成的来源可以在[提供地理位置实体的集成](#integrations-that-provide-geolocation-entities)中找到。
      - 该列表仅显示当前存在的事件的来源。如果列表中没有该来源，请自行输入。详情请参阅[故障排除](#troubleshooting)。
   3. 选择**保存**。

## 获取家附近事件的通知

要在您选择的区域（例如您家附近）发生事件（如地震）时收到通知，请创建一个使用地理位置触发器的自动化（automation）。

1. 添加一个提供地理位置实体的集成，如[在仪表盘上显示地理位置事件](#showing-geolocation-events-on-a-dashboard)中所述。
2. 在{% my zones title="**设置** > **区域、标签与地理位置区域**" %}中创建您想监测的地理位置区域（zone）。为避免该区域影响人员和设备的显示位置，请开启**被动模式**。
3. 创建一个使用[地理位置触发器](/home-assistant/triggers/geo_location/)的自动化。输入集成的来源，选择该区域，并在**事件**下保持**进入**。
4. 可选：要仅对某些事件做出反应，请添加一个[模板条件（condition）](/home-assistant/conditions/template/)来检查事件的属性。
5. 添加一个发送通知的动作（action），然后保存自动化。
   - 有关完整的自动化示例，请参阅[森林火灾示例](/home-assistant/triggers/geo_location/#automation-get-a-notification-about-a-bush-fire-near-your-home)。

## 提供地理位置实体的集成

以下集成会创建地理位置实体。每项显示集成名称，后跟其来源：

- [全球灾害预警与协调系统（GDACS）](/home-assistant/integrations/gdacs/)：`gdacs`
- [GeoJSON](/home-assistant/integrations/geo_json_events/)：`geo_json_events`
- [GeoNet NZ Quakes](/home-assistant/integrations/geonetnz_quakes/)：`geonetnz_quakes`
- [IGN Sismología](/home-assistant/integrations/ign_sismologia/)：`ign_sismologia`
- [NSW Rural Fire Service Incidents](/home-assistant/integrations/nsw_rural_fire_service_feed/)：`nsw_rural_fire_service_feed`
- [Queensland Bushfire Alert](/home-assistant/integrations/qld_bushfire/)：`qld_bushfire`
- [美国地质调查局地震灾害（USGS）](/home-assistant/integrations/usgs_earthquakes_feed/)：`usgs_earthquakes_feed`

## 地理位置状态

地理位置实体（entity）的状态（state）是事件到集成所监测位置的距离，四舍五入到小数点后一位，例如 `12.3`。默认情况下，这是您家的位置。单位由集成决定。大多数集成使用公里，如果您的 Home Assistant 使用美制单位系统，一些集成会切换为英里。

此外，实体还可以具有以下状态。每项显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：距离未知。

### 地理位置属性

每个地理位置实体具有以下属性。每项显示您在 Home Assistant 界面中看到的标签，后跟 Home Assistant 存储该属性时使用的属性名称：

- **来源**（`source`）：创建该实体的集成的来源，例如 `gdacs`。
- **纬度**（`latitude`）：事件的纬度，四舍五入到小数点后五位。
- **经度**（`longitude`）：事件的经度，四舍五入到小数点后五位。

许多集成会添加自己的属性，例如事件（incident）的类型或状态。要仅对某些事件做出反应，请在[模板条件](/home-assistant/conditions/template/)中检查这些属性。

{% include integrations/triggers.md %}

## 故障排除

{% details "地图卡片设置中未列出地理位置来源" %}

### 症状：地理位置来源下未列出任何来源

在地图卡片设置中，您想添加一个地理位置来源，但在**地理位置来源**下没有列出任何来源。列表也可能显示**没有可用的地理位置来源**。

#### 说明

**地理位置来源**列表仅显示您已添加且当前有事件的集成的来源。地图卡片不会为您添加集成。如果您尚未添加提供地理位置实体的集成，则列表为空。

#### 解决方法

1. 检查您是否已添加提供地理位置实体的集成：
   - 前往{% my integrations title="**设置** > **设备与服务**" %}并查找该集成。对于在{% term "`configuration.yaml`" %}中设置的集成，请检查该文件。
   - 有关集成列表，请参阅[提供地理位置实体的集成](#integrations-that-provide-geolocation-entities)。
2. 如果您尚未添加，请按照[在仪表盘上显示地理位置事件](#showing-geolocation-events-on-a-dashboard)中的步骤操作。
3. 如果已添加集成但其来源仍未列出，则说明当前没有匹配的事件。
   - 请自行输入来源，例如 `gdacs`，然后选择**保存**。一旦集成为事件创建实体，事件就会显示在地图上。
   - 如果您预期会看到某个事件，请检查集成的筛选条件（例如围绕您家的半径），并在需要时将其放宽。对于 GDACS、GeoJSON 和 GeoNet NZ Quakes，设置后无法更改筛选条件：请删除该集成，然后使用更宽的筛选条件重新添加。对于其他集成，请在您的{% term "`configuration.yaml`" %}文件中更改筛选条件，然后重启 Home Assistant。

如果集成提供了数据提供者的名称，列表会显示数据提供者的名称而不是来源。例如，来源 `gdacs` 会显示为**全球灾害预警与协调系统**。

{% enddetails %}
