---
description: 将 Starlink 集成到 Home Assistant 的说明。
ha_release: 2023.2
ha_domain: starlink
---

**Starlink** {% term integration %} 允许您将 [Starlink](https://www.starlink.com/) 集成到 Home Assistant 中。

**重要提示：** 如果您的 Starlink 处于旁路模式（bypass mode），您需要为其开放一条路由，以便能够访问本地 API。否则此集成将无法工作。

{% include integrations/config_flow.md %}

### 传感器

- Ping - Starlink 测量到的 ping 延迟，单位为毫秒
- Ping 丢包率 - 失败的 ping 请求（即“丢包”）的百分比。这是 Starlink 应用中“正常运行时间”（Uptime）的反向指标。
- 信号质量 - Dishy 报告的信号质量，以百分比表示
- 方位角 - Dishy 朝向的方向，以度为单位
- 仰角 - Dishy 当前的仰角，以度为单位
- 上次重启 - Starlink 上次开机的时间
- 上行吞吐量 - 通过用户终端上传的数据量
- 下行吞吐量 - 通过用户终端下载的数据量
- 上传 - 通过用户终端上传的总字节数
- 下载 - 通过用户终端下载的总字节数
- 功率 - 上次测量的功率，单位为瓦
- 能耗 - 能源消耗，单位为千瓦时

### 二元传感器

- 已连接 - Starlink 是否已连接到互联网
- 有可用更新 - 是否有待安装的更新
- 漫游模式 - Starlink 是否处于“漫游”状态。漫游是一项可选的升级服务，允许您在家庭地址之外使用您的 Starlink（也称为“便携模式”）

#### 诊断传感器

- 受遮挡 - Dishy 当前是否被遮挡
- 加热中 - Dishy 当前是否在加热。这可能是由于低温，或是在尝试融化冰雪
- 休眠 - Starlink 是否处于“休眠”状态，依据 Starlink 应用中定义的时间表
- 支杆接近垂直 - Dishy 是否安装端正
- 电机卡住 - Dishy 是否无法移动
- 以太网速度慢 - 以太网链路是否未达到最高（千兆）速度
- 热节流 - Starlink 是否为避免过热而降低了性能
- 位置异常 - Starlink 是否检测到在其指定区域之外运行

### 按钮

- 重启 - 重启您的用户终端

### 开关

- 收起 - 控制 Dishy 是否收起
- 休眠时间表 - 控制 Starlink 是否按预定时间表进入节能休眠模式
- 仅使用 Starlink 定位 - 控制 Dishy 是否仅使用 Starlink 卫星（不使用 GPS）来确定其位置。这与 Starlink 应用中的**仅使用 Starlink 定位**（Use Starlink positioning exclusively）设置相对应，在 GPS 被干扰或欺骗的地区可能会有所帮助。Dishy 重启时会关闭此设置。若要保持开启，请创建一个自动化，在**上次重启**传感器发生变化时重新打开该开关。

### 设备追踪器

- 设备位置 - 追踪 Dishy 的纬度、经度和海拔。您需要通过 Starlink 应用允许本地网络的位置访问权限，此功能才能工作。该功能在 Starlink 应用中默认禁用，因此在 Home Assistant 中也默认禁用。

### 时间

- 休眠开始时间 - 如果启用了“休眠时间表”，Starlink 进入休眠模式的时间
- 休眠结束时间 - 如果启用了“休眠时间表”，Starlink 退出休眠模式的时间
