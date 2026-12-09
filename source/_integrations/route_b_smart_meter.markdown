---
description: 使用 B Route 集成您的智能电表。
ha_release: '2025.10'
ha_domain: route_b_smart_meter
---

**Smart Meter B Route** {% term integration %} 允许您通过 B Route 协议访问智能电表的数据。

## 概述

此集成使您能够在 Home Assistant 中通过 B Route 协议访问和监控智能电表的家庭能耗数据。您需要一个兼容的 USB 适配器（dongle）以及您的 B Route 凭据来设置此集成。它已针对日本市场进行测试，大多数家庭都符合条件，智能电表的安装是免费的。您可以在东京电力公司（TEPCO）的[这里](https://www.tepco.co.jp/en/pg/development/domestic/smartmeter-e.html)找到一些信息，其他电力公司可能也有类似的页面。

## 前提条件

即使您与新电力零售商签订了合同，您仍然可以通过向地区电力公司（例如东京的 TEPCO）申请来使用此服务。
请确保您的供电不是公寓楼的集中供电。

1. 兼容的 USB 适配器（已测试的有）：
    - 来自 [Ratoc Systems](https://www.ratocsystems.com/products/wisun/usb-wisun/rs-wsuha/) 的 Wi-SUN USB 适配器。
    - 来自 [Tessera Technology Inc.](https://www.tessera.co.jp/product/rfmodul/rl7023stick-d_dss.html) 的 Wi-SUN Module RL7023 Stick-D/DSS。
    - 来自 [Tessera Technology Inc.](https://www.tessera.co.jp/product/rfmodul/rl7023stick-d_ips.html) 的 Wi-SUN Module RL7023 Stick-D/IPS（已停产）。
2. [从您的电力公司获取的 B Route 凭据](#obtaining-b-route-credentials)。
3. 智能电表：
    - 支持 B Route 协议的智能电表。
    - 如果您是租户但房屋未配备智能电表，您需要联系您的房屋管理公司，因为安装是免费的，但可能需要获得许可。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device:
  description: "Wi-SUN USB 适配器，从 Home Assistant 发现的 USB 串行设备中选择。Home Assistant 发现的适配器已被自动选中。"
B Route ID:
  description: "来自您电力公司的 B Route ID。请参阅[获取 B Route 凭据](#obtaining-b-route-credentials)。"
Password:
  description: "来自您电力公司的 B Route 密码。"
{% endconfiguration_basic %}

### 信号覆盖范围

Wi-SUN USB 适配器的典型信号覆盖范围在室内约为 50 米，在室外可达 200 米，具体取决于墙壁、干扰和其他障碍物等环境因素。

## 获取 B Route 凭据

1. **联系您的电力公司**：联系您的电力供应商并索取您的 B Route 凭据。例如，如果您住在东京，请联系 TEPCO。
2. **提供必要信息**：您可能需要提供您的智能电表 ID、客户 ID 或其他身份识别信息。
3. **接收凭据**：您的电力公司将为您提供用于访问 B Route 数据的用户 ID 和密码。

请参阅以下链接申请您的 B Route 凭据：

- [北海道电力](https://www.hepco.co.jp/network/electric_life/service/electronic_meter/b_route_service_low.html)
- [东北电力](https://nw.tohoku-epco.co.jp/consignment/request/other/)
- [东京电力（TEPCO）](http://www.tepco.co.jp/pg/consignment/liberalization/smartmeter-broute.html)
- [中部电力](https://www.chuden.co.jp/home/smartmeter/intro/use/index.html)
- [北陆电力](http://www.rikuden.co.jp/nw_kojin/b_routeservice.html)
- [关西电力](http://www.kepco.co.jp/corporate/smartmeter/routeb/routeb_how.html)
- [中国电力](https://www.energia.co.jp/nw/safety/smartmeter/route-b.html)
- [四国电力](https://www.yonden.co.jp/nw/b_root/index.html)
- [九州电力](https://www.kyuden.co.jp/td_service_meter_b-root_index.html)
- [冲绳电力](https://www.okiden.co.jp/business-support/service/smartmeter/b-route/index.html)

## 获取您的每月用电量数据

默认情况下，您获得的数据是自过去某个未知日期以来的总用电量。如果您想获取每月用电量数据，可以使用 [utility_meter](/home-assistant/integrations/utility_meter/) {% term integration %}。

## 获取您的每月费用数据

要获取每月费用数据，您可以将 [template sensor](/home-assistant/integrations/template/) {% term integration %} 与 [utility_meter](/home-assistant/integrations/utility_meter/) {% term integration %} 结合使用。您需要知道您的电价（每 kWh 的费用）才能计算费用。例如，如果您使用的是东京燃气（Tokyo Gas）且价格取决于您的用量，您可以使用以下模板，并将计量单位设置为您的货币每 kWh（例如 JPY/kWh）以及相应的传感器名称：

```yaml
{% raw %}
{% set consumption = states('sensor.tokyo_gas_electricity_monthly_consumption') | float(0) %}
{% if consumption < 120 %}
29.9
{% elif consumption < 300 %}
35.41
{% else %}
37.47
{% endif %}
{% endraw %}
```

## 数据更新

此集成每 5 分钟{% term polling polls %}一次智能电表。

## 移除 {% term integration %}

此 {% term integration %} 遵循标准的 {% term integration %} 移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
