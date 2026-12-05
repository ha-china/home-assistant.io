---
description: 获取您所在县的停电数量
ha_release: 2022.4
ha_domain: peco
---

PECO 是一家为费城都会区提供电力的公共事业公司。

要了解更多关于 PECO 的信息，请访问[**他们的关于页面**](https://www.peco.com/AboutUs/Pages/Default.aspx)。

{% note %}
此集成仅适用于 PECO 客户。要查看您所在的县是否受支持，请查看[**他们的停电地图**](https://www.peco.com/Outages/CheckOutageStatus/Pages/OutageMap.aspx)。

PECO 是 Exelon Business Services Co., LLC 的注册商标
{% endnote %}

{% include integrations/config_flow.md %}


## 可用实体

PECO Outage Counter 集成允许您获取任意县当前的停电数量，以及整个运营区域的总数。

- **Outage Count（停电数量）**：这将返回某个县或整个运营区域当前的停电数量。
- **Smart Meter（智能电表）**：这可以使用部分电表的智能电表功能来验证电力是否正在输送到您的家中。

此集成将创建以下 6 个实体：

- 一个显示您所在县有多少停电的传感器。
- 一个显示断电客户总数的传感器。
- 一个显示该县服务客户总数的传感器。
- 一个显示断电客户百分比的传感器。
- 一个显示当您打开在线停电地图时出现的警报的传感器。
- 一个返回您电表状态的二进制传感器（binary sensor）。

{% include integrations/config_flow.md %}
