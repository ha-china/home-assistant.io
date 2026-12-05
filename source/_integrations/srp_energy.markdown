---
description: 如何在 Home Assistant 中集成 SRP Energy。
ha_release: 2020.12
ha_domain: srp_energy
---

**SRP Energy** {% term integration %} 集成为其客户显示来自 SRP 每小时用电量报告的信息。

您需要一个用户名、密码和账户 ID，可以在 [SRP](https://www.srpnet.com) 上创建。

{% include integrations/config_flow.md %}

## 能源

由于公用事业公司发布用量/费用数据存在延迟，该集成会将数据插入到统计对象中。
您可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中找到这些统计信息，并搜索 "srp"。

{% note %}
由于这种延迟，您在能源仪表盘中看不到今天的数据，昨天的数据可能需要几个小时才能完整显示。
{% endnote %}

在初始设置时，该集成会拉取上个月的每小时数据。

在能源仪表盘的配置中（{% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}）：

对于电力：

1. 在 **Electricity grid** 下选择 **Add consumption**。
2. 为 **consumed energy** 选择 **SRP {custom name} electric consumption**。
3. 选择单选按钮 **Use an entity tracking the total costs**。
4. 为 **entity with the total costs** 选择 **SRP {custom name} electric cost**。

## 已知限制

- 数据存在延迟，通常最长可达一天。
- SRP 任意一天的每小时费用数据之和，与其网站上显示的每日费用相比，往往会有几美分的差异。

## 故障排除

- 在提交 issue 之前，请确保您可以访问公用事业公司网站上的用电量部分或仪表盘，并验证那里的数据是最新的。
- 在 Home Assistant 的能源仪表盘中，请确保使用的是统计信息而不是传感器。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您移除该集成，统计信息不会自动删除。
您可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中找到并删除这些统计信息，搜索 "srp" 即可。
