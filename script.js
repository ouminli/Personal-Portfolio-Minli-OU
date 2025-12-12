// script.js
/* 
 * ECLT5830 Network and Web Programming
 * 
 * I declare that the assignment here submitted is original
 * except for source material explicitly acknowledged,
 * and that the same or closely related material has not been
 * previously submitted for another course.
 * I also acknowledge that I am aware of University policy and
 * regulations on honesty in academic work, and of the disciplinary
 * guidelines and procedures applicable to breaches of such
 * policy and regulations, as contained in the website.
 * 
 * University Guideline on Academic Honesty:
 * http://www.cuhk.edu.hk/policy/academichonesty
 * Faculty of Engineering Guidelines to Academic Honesty:
 * https://www.erg.cuhk.edu.hk/erg/AcademicHonesty
 * 
 * Student Name: 欧敏莉
 * Student ID : 1155242922
 * Date : 2025-11-08
 */

// 页面加载完成后执行
// 使用DOMContentLoaded事件确保DOM完全加载后执行代码
document.addEventListener('DOMContentLoaded', function() {
    // 初始化图表
    generateChart(); // 调用生成图表的函数
});

// 设置图片点击事件
// 此函数用于为头像图片添加点击放大功能
function setEvent() {
    // 获取图片元素
    // 通过ID选择器获取头像图片元素
    const profileImg = document.getElementById('profile-img');
    
    // 添加点击事件监听器
    // 为头像图片添加点击事件处理函数
    profileImg.addEventListener('click', function() {
        // 点击后放大图片
        // 检查当前图片是否已经放大
        if (this.style.transform === 'scale(1.5)') {
            // 如果已经放大，则恢复原始大小
            this.style.transform = 'scale(1)'; // 设置缩放比例为1（原始大小）
        } else {
            // 如果未放大，则放大图片
            this.style.transform = 'scale(1.5)'; // 设置缩放比例为1.5（放大50%）
        }
        // 添加过渡效果，使缩放变化更平滑
        this.style.transition = 'transform 0.3s ease'; // 设置变换过渡效果，0.3秒缓动
    });
}

// 添加留言功能
// 此函数处理留言表单的提交和留言显示
function addMessage () {
    // 获取输入框的值
    // 通过ID选择器获取姓名输入框和留言输入框
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    
    // 获取留言容器
    // 通过ID选择器获取留言显示容器
    const messageContainer = document.getElementById('message-container');
    
    // 检查输入是否为空
    // 使用trim()方法去除首尾空格后检查是否为空
    if (nameInput.value.trim() === '' || messageInput.value.trim() === '') {
        // 如果任一输入框为空，显示警告信息
        alert('Please enter your name and message！'); // 弹出警告对话框
        return; // 终止函数执行
    }
    
    // 创建新的留言元素
    // 创建一个div元素用于显示单条留言
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-item'; // 设置CSS类名
    
    // 获取当前时间
    // 创建Date对象获取当前时间
    const now = new Date();
    // 将时间格式化为本地字符串
    const timeString = now.toLocaleString('zh-CN');
    
    // 设置留言内容
    // 使用模板字符串设置留言的HTML结构
    messageDiv.innerHTML = `
        <div class="message-header">
            <span class="message-name">${nameInput.value}</span>
            <span class="message-time">${timeString}</span>
        </div>
        <div class="message-content">${messageInput.value}</div>
    `;
    
    // 将留言添加到容器中
    // 使用appendChild方法将新留言添加到留言容器末尾
    messageContainer.appendChild(messageDiv);
    
    // 清空输入框
    // 将姓名和留言输入框的值设为空字符串
    nameInput.value = '';
    messageInput.value = '';
}

// 生成图表（根据学号以2结尾，使用折线图）
// 此函数使用billboard.js库创建折线图
function generateChart() {
    // 图表数据 - 根据作业要求
    // 定义图表的数据列，包含三组数据
    const chartData = {
        columns: [
            ['data1', 8, 86, 52, 97, 23], // 第一组数据
            ['data2', 26, 6, 70, 1, 54],  // 第二组数据
            ['data3', 50, 79, 56, 83, 53] // 第三组数据
        ],
        type: 'line', // 图表类型为折线图
        colors: {
            data1: 'rgba(255, 215, 0, 0.9)', // 第一组数据颜色 - 淡黄色
            data2: 'rgba(255, 100, 100, 0.9)', // 第二组数据颜色 - 淡红色
            data3: 'rgba(100, 150, 255, 0.9)'  // 第三组数据颜色 - 淡蓝色
        }
    };
    
    // 生成图表
    // 使用billboard.js的generate方法创建图表
    var chart = bb.generate({
        bindto: '#chart', // 绑定到ID为chart的HTML元素
        data: chartData, // 设置图表数据
        size: {
            height: 320 // 设置图表高度为320像素
        },
        line: {
            classes: ["line-glow"] // 添加发光效果类
        },
        axis: {
            x: {
                type: 'category', // X轴类型为分类轴
                categories: ['类别1', '类别2', '类别3', '类别4', '类别5'], // X轴分类标签
                tick: {
                    text: {
                        style: {
                            color: '#ffffff', // X轴文本颜色为白色
                            fontSize: '12px' // X轴文本字体大小
                        }
                    }
                }
            },
            y: {
                tick: {
                    text: {
                        style: {
                            color: '#ffffff', // Y轴文本颜色为白色
                            fontSize: '12px' // Y轴文本字体大小
                        }
                    }
                }
            }
        },
        grid: {
            y: {
                lines: [
                    {value: 0, class: 'grid-line'} // 在Y轴0值处添加网格线
                ]
            }
        },
        legend: {
            item: {
                text: {
                    style: {
                        color: '#ffffff' // 图例文本颜色为白色
                    }
                }
            }
        },
        tooltip: {
            contents: {
                // 自定义工具提示内容模板
                template: function(data) {
                    // 创建工具提示的HTML结构
                    let html = '<div class="custom-tooltip" style="background: rgba(0,0,0,0.8); color: white; padding: 10px; border-radius: 5px;">';
                    html += '<div class="tooltip-title" style="font-weight: bold; margin-bottom: 5px;">' + data[0].x + '</div>'; // 工具提示标题
                    // 遍历所有数据点
                    for (let i = 0; i < data.length; i++) {
                        html += '<div class="tooltip-item" style="display: flex; justify-content: space-between; margin-bottom: 3px;">' +
                            '<span class="tooltip-name" style="color:' + data[i].color + '; margin-right: 10px;">' + 
                            data[i].name + '</span>' + // 数据系列名称
                            '<span class="tooltip-value">' + data[i].value + '</span>' + // 数据值
                            '</div>';
                    }
                    html += '</div>';
                    return html; // 返回工具提示HTML
                }
            }
        }
    });
    
    // 添加线条发光效果
    // 使用setTimeout确保在图表渲染完成后添加效果
    setTimeout(function() {
        // 选择所有折线图线条元素
        const lines = document.querySelectorAll('#chart .bb-line');
        // 为每条线条添加发光效果
        lines.forEach(line => {
            line.style.filter = 'drop-shadow(0 0 3px rgba(255, 255, 255, 0.5))'; // 设置投影滤镜
        });
        
        // 确保图表中的文本为白色
        // 选择图表中的所有文本元素
        const texts = document.querySelectorAll('#chart text');
        // 将每个文本元素的填充颜色设置为白色
        texts.forEach(text => {
            text.setAttribute('fill', '#ffffff'); // 设置填充属性
        });
    }, 500); // 延迟500毫秒执行
}