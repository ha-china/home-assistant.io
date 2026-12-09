---
description: 有关如何在 Home Assistant 中集成 Trafikverket Ferry 的说明。
ha_release: 2022.5
ha_domain: trafikverket_ferry
---

从 [Trafikverket](https://www.trafikverket.se/) 获取轮渡出发信息。

## 前提条件

要获取 API 密钥，请[在 Trafikverket 开放数据门户注册](https://data.trafikverket.se/)。

{% include integrations/config_flow.md %}

## 使用场景

- 获取下一次出发及其相关信息。
- 目的港为可选项，留空时将显示所选出发港可用的下一个目的地。
- 选择特定时间后，将仅显示该时间之后的出发班次。
- 通过取消勾选预填的星期几，您可以进行选择，例如仅在需要时选择周一至周五。

## 传感器

- 根据所选条件得出的出发日期和时间。
- 用于跟踪下一次出发之后两个班次的出发传感器（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- 出发港。
- 目的港。
- 修改时间（此传感器默认停用）。

Trafikverket 提供的与特定出发班次相关的其他信息将作为属性显示在所有传感器上。

## 轮渡港口名称

点击[此处](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=1/373767.82/6890962.41/&Layers=Ferries%2b)查看港口名称示例，使用城市名称作为港口，例如 "Ekerö"、"Svanesund"。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

如果您不再将此 API 密钥用于其他用途，也可以从 [Trafikverket 开放数据门户](https://data.trafikverket.se/)中将其删除。
