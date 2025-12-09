import { ToastController } from '@ionic/angular';
export const presentToast=async(toastController:ToastController,msg:string )=>{
  const toast = await toastController.create({
    message: msg,
    duration: 2000,
    color: 'success'
  });
  await toast.present();
}