---
description: 有关如何在 Home Assistant 中集成 Trafikverket Train 的说明。
ha_release: 0.96
ha_domain: trafikverket_train
---

从 [Trafikverket](https://www.trafikverket.se/) 获取火车出发信息。

## 使用场景

- 获取两个车站之间的下一班出发信息。
- 获取两个车站之间特定出发时间的信息。
- 在您的火车延误或取消时设置提醒或执行动作。

## 获取的数据

- 特定火车线路的下一班出发。
- 取消状态。
- 延误时间。
- 无延误时的计划时间。
- 有延误时的预计到达时间。
- 实际时间——实际到达的时间。
- 其他信息/附加文本。
- 偏差信息。

下一班出发是根据实际、预计和计划时间计算的，以提供最准确的出发信息。

如果未设置特定的出发时间，集成将返回接下来的 3 班出发。

您可以根据产品描述进行筛选，例如 `SJ Regionaltåg`，以仅查看两个车站之间的特定列车。

## 前提条件

请点击[这里](https://data.trafikverket.se/)并注册以获取 API 密钥。

{% include integrations/config_flow.md %}

## 火车站名称

点击[这里](https://www.trafikverket.se/trafikinformation/tag/?ArrDep=departure&)查看火车站名称的示例。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

如果您不再将此 API 密钥用于其他用途，也可以从 [Trafikverket 开放数据门户](https://data.trafikverket.se/)中将其移除。
