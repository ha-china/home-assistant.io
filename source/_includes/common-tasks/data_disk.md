## 使用外部数据盘

{% term "Home Assistant Operating System" %} 支持将数据存储在辅助存储介质上。例如，可以是第二块内置 SSD 或 HDD，也可以是通过 USB 连接的 SSD 或 HDD。该数据盘不仅包含用户数据，还包含大部分 Home Assistant 软件，包括 {% term "Home Assistant Core" %} 和附加组件。这意味着一块高速的数据盘将使整个系统快得多。

![展示数据盘功能架构的示意图](/home-assistant/images/haos/usb-data-disk.png)

您可以在现有安装上使用数据盘功能而不会丢失数据。系统会自动将现有数据移动到外部数据盘。开始之前，请[创建一个备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)，其中包含所有内容，并[下载该备份](/home-assistant/common-tasks/general/backups/#downloading-your-local-backups)。

{% caution %}
目标磁盘上的所有数据都将被覆盖！
{% endcaution %}

{% important %}
外部数据盘的存储容量必须大于现有（启动）磁盘的存储容量。
{% endimportant %}

{% important %}
如果您之前在 {% term "Home Assistant Operating System" %} 中使用过某块数据盘，则需要先使用主机电脑删除其所有分区，*然后*才能再次将其用作数据盘。
{% endimportant %}

### 使用 UI 移动数据分区

1. 将数据盘连接到您的系统。
2. 在 UI 中前往 {% my storage title="Settings > System > Storage" %}。
3. 选择 **移动数据盘**。
4. 从可用设备列表中选择该数据盘。
5. 选择 **移动**。
   - 根据数据量的大小，这可能需要一段时间。

### 使用 CLI 移动数据分区

要查看当前的数据盘，请使用：

```sh
$ ha os info
...
data_disk: /dev/mmcblk1p4
...
```

要获取 `datadisk` 可使用的潜在目标列表：

```sh
ha os datadisk list
```

要开始移动到新数据盘，请使用 `move` 命令：

```sh
ha os datadisk move /dev/sdx
```

系统将准备数据盘并立即重启。重启可能需要 10 分钟或更长时间，具体取决于新数据盘的速度；请耐心等待！

{% warning %}
使用 USB 连接的 SSD 可能会消耗相当多的电力。例如，在 Raspberry Pi 3 上，官方 Raspberry Pi 电源（PSU）只能提供 2.5A，这可能过于紧张。如果遇到问题，请使用功率更大的电源。或者使用带供电的 USB 集线器：将集线器连接到 Raspberry Pi 的一个 USB 接口，并将 SSD 连接到集线器。在这种设置下，集线器的电源将为所连接的设备供电。
{% endwarning %}

### 将外部数据盘迁移到另一个系统

本节介绍如何将外部数据盘从一个系统移动到另一个系统。
如果以下情况符合您的使用场景，这可能是一个可行的选择：

- 您已经有一个正在使用外部数据盘的、正常运行的 Home Assistant 实例（系统 1）。
- 您有另一个新的 Home Assistant 实例（系统 2）。
- 您现在想在系统 2 上使用系统 1 的数据盘。

目标是将数据从系统 1 迁移到系统 2。一种方法是[恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。另一种方法是移动数据盘。如果您的外部磁盘上有大量数据，或者您的外部磁盘比新系统拥有更大的存储容量，这可能是一个值得考虑的选项。

#### 前提条件

- 一个使用外部数据盘的 Home Assistant 实例（系统 1）
- 一个您想将外部数据盘移动到其上的 Home Assistant 实例（系统 2）

#### 将外部数据盘迁移到另一个系统

要将外部数据盘从一个系统迁移到另一个系统，请按照以下步骤操作：

1. [为两个系统创建备份](/home-assistant/common-tasks/general/backups/)，并将这些备份存储在另一个系统上（并非严格必要，但为以防万一建议这样做，至少对重要数据而言）。
2. 关闭系统 1 并取出数据盘。
3. 确保系统 2 已安装 Home Assistant OS，并且 Home Assistant 已启动并运行。此时 Home Assistant 正在使用启动盘（如 SD 卡）上的数据盘（分区）。
4. 确保系统 2 已完成基本的[入门引导](/home-assistant/getting-started/onboarding/)步骤，包括自动发现设备的最后几个步骤。
5. 将外部磁盘插入系统 2，然后前往 {% my system_dashboard title="**Settings** > **System**" %}。接着，选择右上角的电源 {% icon "mdi:power" %} 图标，选择 **更多选项**，然后选择 **重启系统**。
   结果：将显示一个修复问题 **检测到多个数据盘**。
   - 出现该修复问题是因为系统 2 现在看到了两个名称相同的文件系统。重启期间，会与现有数据盘发生名称冲突，因为无法确定应使用哪个文件系统。这可能导致系统随机选择其中一个。因此您必须做出决定。
6. 打开该修复问题并选择以下选项之一：
   - 选择 **使用检测到的数据盘代替当前系统**。
     - 这将覆盖系统 2 当前的文件系统，改用您的外部数据盘。
     - 您将无法再访问当前的 Home Assistant 数据。它将被标记为非活动数据盘。
   - 如果您改变了使用外部数据盘的想法：
     - 拔出外部数据盘。
     - 如果由于某种原因无法拔出外部数据盘，请选择 **标记为非活动数据盘（重命名文件系统）**。
       - 这可确保重启后不会发生名称冲突。
       - 这也意味着您无法使用存储在外部磁盘上的文件系统。
       - 您将继续使用系统 2 当前的文件系统。
