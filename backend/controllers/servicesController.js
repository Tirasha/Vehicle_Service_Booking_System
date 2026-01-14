import Service from '../models/Service.js'

export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 })
    res.json(services)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch services' })
  }
}

export const createService = async (req, res) => {
  try {
    const { title, subtitle, details, img, duration, price, benefits, active } = req.body

    const service = new Service({
      title,
      subtitle,
      details,
      img,
      duration,
      price,
      benefits: Array.isArray(benefits) ? benefits : [benefits],
      active: active !== false
    })

    const saved = await service.save()
    res.status(201).json(saved)
  } catch (error) {
    console.error('Service creation error:', error)
    res.status(500).json({ message: error.message })
  }
}

export const updateService = async (req, res) => {
  try {
    const { id } = req.params
    const { title, subtitle, details, img, duration, price, benefits, active } = req.body

    const service = await Service.findByIdAndUpdate(
      id,
      {
        title,
        subtitle,
        details,
        img,
        duration,
        price,
        benefits: Array.isArray(benefits) ? benefits : [benefits],
        active
      },
      { new: true }
    )

    if (!service) {
      return res.status(404).json({ message: 'Service not found' })
    }

    res.json(service)
  } catch (error) {
    res.status(500).json({ message: 'Failed to update service' })
  }
}

export const deleteService = async (req, res) => {
  try {
    const { id } = req.params
    const service = await Service.findByIdAndDelete(id)

    if (!service) {
      return res.status(404).json({ message: 'Service not found' })
    }

    res.json({ message: 'Service deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete service' })
  }
}

export const toggleServiceActive = async (req, res) => {
  try {
    const { id } = req.params
    const service = await Service.findById(id)

    if (!service) {
      return res.status(404).json({ message: 'Service not found' })
    }

    service.active = !service.active
    await service.save()

    res.json(service)
  } catch (error) {
    res.status(500).json({ message: 'Failed to toggle service' })
  }
}
