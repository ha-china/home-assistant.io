---
description: 在 Home Assistant 中设置 Tautulli 传感器的说明。
ha_release: 0.82
ha_domain: tautulli
---

**Tautulli** {% term integration %} 将监控指定 [Tautulli 服务器][tautulli] 上的活动。它会创建一个传感器，以当前活动流的数量作为状态。如果点击该传感器查看更多详情，它将显示更多统计数据。

## 设置

要找到你的 `api_key`，请打开 Tautulli 网页界面，导航到 `Settings`，然后进入 `Web interface`。`api_key` 将位于该页面的底部。

{% include integrations/config_flow.md %}

默认提供以下统计数据：

- LAN 带宽
- 直接播放（direct play）数量
- 直接串流（direct stream）数量
- 串流数量
- 最热门电影
- 最热门电视节目
- 最热门用户
- 总带宽
- 转码数量
- WAN 带宽

[tautulli]: https://tautulli.com
