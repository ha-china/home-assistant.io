---
description: 将 Monoprice 6-Zone Home Audio Controller 集成到 Home Assistant 的说明。
ha_release: 0.56
ha_domain: monoprice
---

**Monoprice 6-Zone Amplifier** {% term integration %} 允许您通过串口连接控制 [Monoprice 6-Zone Amplifier](https://www.monoprice.com/product?p_id=10761)。

{% include integrations/config_flow.md %}


## 配置说明

如果您使用的是 IP232 模块而不是直接串口连接，请在端口设置中使用 `socket://<host>:<port>`。

音源之后也可以在集成选项中进行编辑（选择该集成时右上角的齿轮图标）。请注意，编辑音源将删除您可能已保存的快照。

## 区域管理

系统会为所有可能的 18 个区域创建设备和实体，并可以通过常规的 Home Assistant 方法启用、禁用和重命名它们。
默认情况下，前 6 个区域（11..16）处于启用状态，并且在首次运行时会尝试自动检测 12 个扩展区域（21..26 和 31..36）。

{% include integrations/actions.md %}
