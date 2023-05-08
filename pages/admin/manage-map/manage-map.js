// pages/manage-map/manage-map.js
let db = wx.cloud.database()
Page({

    /**
     * 页面的初始数据
     */
    data: {
        sid: 1,
        map: null,
        map_id: null,
        cover: null,
        cover_id: null,
        mapurl: null,
        coverurl: null
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        this.get()
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady() {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {

    },

    get() {
        db.collection('resource')
            .where({
                name: "地图"
            })
            .get()
            .then(res => {
                console.log('success', res.data[0].img)
                this.setData({
                    map: res.data[0].img,
                    map_id: res.data[0]._id
                })
            })
            .catch(err => {
                console.log('fail', err)
            })

        db.collection('resource')
            .where({
                name: "封面"
            })
            .get()
            .then(res => {
                console.log('success', res.data[0].img)
                this.setData({
                    cover: res.data[0].img,
                    cover_id: res.data[0]._id
                })
            })
            .catch(err => {
                console.log('fail', err)
            })
    },

    getCover() {
        var that = this
        wx.chooseMedia({
            count: 1,
            success(res) {
                console.log(res.tempFiles)
                var po = res.tempFiles[0].tempFilePath.lastIndexOf(".")
                var ext = res.tempFiles[0].tempFilePath.slice(po)
                wx.cloud.uploadFile({
                    cloudPath: new Date().getTime() + ext,
                    filePath: res.tempFiles[0].tempFilePath,
                    success(res) {
                        console.log(res.fileID)
                        that.setData({
                            coverurl: res.fileID
                        })
                    }
                })
            }
        })
    },

    getMap() {
        var that = this
        wx.chooseMedia({
            count: 1,
            success(res) {
                console.log(res.tempFiles)
                var po = res.tempFiles[0].tempFilePath.lastIndexOf(".")
                var ext = res.tempFiles[0].tempFilePath.slice(po)
                wx.cloud.uploadFile({
                    cloudPath: new Date().getTime() + ext,
                    filePath: res.tempFiles[0].tempFilePath,
                    success(res) {
                        console.log(res.fileID)
                        that.getImagePath(res.fileID)
                    }
                })
            }
        })
    },

    // 获取图片上传后的https的url路径地址  参数是上传图片的 fileId
    getImagePath(fileId) {
        var that = this
        console.log(fileId)
        wx.cloud.getTempFileURL({
            fileList: [fileId],
            success(res){
                console.log("获取url地址：", res.fileList[0].tempFileURL);
                that.setData({
                    mapurl: res.fileList[0].tempFileURL
                })
            },
        })
    },

    updateCover() {
        if (this.data.coverurl != null) {
            wx.cloud.callFunction({
                    name: 'update',
                    data: {
                        _id: this.data.cover_id,
                        img: this.data.coverurl,
                    }
                })
                .then(res => {
                    console.log('success', res)
                    wx.showToast({
                        title: '添加成功',
                        icon: 'success',
                        duration: 2000
                    })
                    this.get()
                })
                .catch(err => {
                    console.log('fail', err)
                })
        } else {
            wx.showToast({
                title: '请选择图片',
                icon: 'none',
                duration: 2000
            })
        }
    },

    updateMap() {
        if (this.data.mapurl != null) {
            wx.cloud.callFunction({
                    name: 'update',
                    data: {
                        _id: this.data.map_id,
                        img: this.data.mapurl,
                    }
                })
                .then(res => {
                    console.log('success', res)
                    wx.showToast({
                        title: '添加成功',
                        icon: 'success',
                        duration: 2000
                    })
                    this.get()
                })
                .catch(err => {
                    console.log('fail', err)
                })
        } else {
            wx.showToast({
                title: '请选择图片',
                icon: 'none',
                duration: 2000
            })
        }
    },

    click1: function (event) {
        this.setData({
            sid: 1,
        })
    },

    click2: function (event) {
        this.setData({
            sid: 2,
        })
    },
})