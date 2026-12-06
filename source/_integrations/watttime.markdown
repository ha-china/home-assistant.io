---
description: 在 Home Assistant 中设置 WattTime 集成的说明。
ha_release: '2021.10'
ha_domain: watttime
---

**WattTime** {% term integration %} 允许用户从 [WattTime](https://www.watttime.org) 获取某个经纬度的实时排放数据。

## 注册账户

在设置此集成之前，您需要一个 WattTime 账户。注册通过 [WattTime API](https://docs.watttime.org/) 完成。最简单的注册方式是在命令行中使用 cURL：

```bash
curl -X "POST" "https://api.watttime.org/register" \
     -H 'Content-Type: application/json' \
     -d '{
       "username": "<USERNAME>",
       "password": "<PASSWORD>",
       "email": "<EMAIL>",
       "org": "<ORG>"
     }'
```

`org` 的值可以是任意内容，无需代表真实的组织。

{% include integrations/config_flow.md %}

## 传感器

{% note %}
可用的传感器取决于您拥有的 WattTime 订阅类型。您可以通过[他们的网站](https://www.watttime.org/contact/)联系 WattTime 升级您的订阅。
{% endnote %}

| 名称                                  | 订阅级别 | 含义                                                                                                     |
| ------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| Marginal Operating Emissions Rate     | Pro                | 当前测得的每兆瓦时（MWh）二氧化碳磅数                                                         |
| Relative Marginal Emissions Intensity | All                | 过去两周内观测到的最低（最清洁）与最高 MOER 值之间的百分比 |

您可以在 [WattTime API 文档](https://docs.watttime.org/)和 [WattTime 解决方案页面](https://watttime.org/solutions/load-shifting/)上了解更多关于 WattTime 收集的数据的信息。
