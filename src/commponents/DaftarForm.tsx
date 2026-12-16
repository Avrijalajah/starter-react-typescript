import { useState } from "react"
import { useForm } from "react-hook-form"

type FormData = {
    nama: string
    nis: number
    umur: number
    gender: string
    bidang: string
    tools: string[]
    tatib: boolean
}

function DaftarForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<FormData>({ mode: "onChange" })

    const [hasil, setHasil] = useState<FormData | null>(null)

    const onSave = (data: FormData) => {
        setHasil(data)
    }

    return (
        <div className="max-w-md mx-auto p-6">
            <form onSubmit={handleSubmit(onSave)} className="space-y-4 bg-white p-6 rounded-xl shadow">
                <h1 className="text-xl font-bold">Form Pendaftaran Santri</h1>

                <div>
                    <label className="block font-medium">Nama Lengkap</label>
                    <input type="text" placeholder="masukin nama lengkap"
                        className="w-full border rounded px-3 py-2"
                        {...register("nama", {
                            required: "nama wajib diisi",
                            minLength: {
                                value: 3,
                                message: "minimal 3 karakter"
                            }
                        })} />
                    {errors.nama && <p className="text-red-600 text-sm">{errors.nama.message}</p>}
                </div>

                <div>
                    <label className="block font-medium">Umur</label>
                    <input type="number" placeholder="masukin umur"
                        className="w-full border rounded px-3 py-2"
                        {...register("umur", {
                            valueAsNumber: true,
                            required: "umur wajib diisi",
                            min: {
                                value: 15,
                                message: "umur minimal 15 tahun"
                            },
                            max: {
                                value: 20,
                                message: "umur maksimal 20 tahun"
                            }
                        })} />
                    {errors.umur && <p className="text-red-600 text-sm">{errors.umur.message}</p>}
                </div>

                 <div>
                    <label className="block font-medium">NIS</label>
                    <input type="number" placeholder="masukin NIS"
                        className="w-full border rounded px-3 py-2"
                        {...register("nis", {
                            valueAsNumber: true,
                            required: "NIS wajib diisi",
                            min: {
                                value: 100,
                                message: "NIS minimal 100"
                            }
                        })} />
                    {errors.nis && <p className="text-red-600 text-sm">{errors.nis.message}</p>}
                </div>

                <div>
                    <label className="block font-medium">Bidang Sertifikasi</label>
                    <select className="w-full border rounded px-3 py-2"
                        {...register("bidang", { required: "pilih salah satu bidang" })}>
                        <option value="">-- pilih bidang --</option>
                        <option value="Frontend Web">Frontend Web</option>
                        <option value="Backend API">Backend API</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                    </select>
                    {errors.bidang && <p className="text-red-600 text-sm">{errors.bidang.message}</p>}
                </div>

                <div>
                    <label className="block font-medium">Jenis Kelamin</label>
                    <label className="mr-4">
                        <input type="radio" value="Laki-laki"
                            {...register("gender", { required: "pilih salah satu" })} /> Laki-laki
                    </label>
                    <label>
                        <input type="radio" value="Perempuan"
                            {...register("gender", { required: "pilih salah satu" })} /> Perempuan
                    </label>
                    {errors.gender && <p className="text-red-600 text-sm">{errors.gender.message}</p>}
                </div>

                

                <div>
                    <label className="block font-medium">Tools yang Dikuasai</label>
                    {["VS Code", "Git/GitHub", "Figma", "Postman"].map((t) => (
                        <label key={t} className="mr-4">
                            <input type="checkbox" value={t}
                                {...register("tools", {
                                    validate: (v) => (v && v.length > 0) || "centang minimal 1 tools"
                                })} /> {t}
                        </label>
                    ))}
                    {errors.tools && <p className="text-red-600 text-sm">{errors.tools.message}</p>}
                </div>

                <div>
                    <label>
                        <input type="checkbox"
                            {...register("tatib", { required: "tata tertib harus disetujui" })} /> Saya setuju dengan tata tertib
                    </label>
                    {errors.tatib && <p className="text-red-600 text-sm">{errors.tatib.message}</p>}
                </div>

                {isValid && (
                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
                        Kirim Pendaftaran
                    </button>
                )}
            </form>

            {hasil && (
                <div className="mt-6 p-5 rounded-xl border border-green-300 bg-green-50">
                    <h2 className="font-bold mb-2">Ringkasan Pendaftaran</h2>
                    <p>Nama: {hasil.nama}</p>
                    <p>NIS: {hasil.nis}</p>
                    <p>Umur: {hasil.umur} tahun</p>
                    <p>Jenis Kelamin: {hasil.gender}</p>
                    <p>Bidang: {hasil.bidang}</p>
                    <p>Tools: {hasil.tools.join(", ")}</p>
                </div>
            )}
        </div>
    )
}

export default DaftarForm