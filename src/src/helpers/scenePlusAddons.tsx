import Script from "next/script";
 
const SceneScriptAddons = () => {
  return (
    <Script
      async
      id={"handle-gigya-html-functions"}
      dangerouslySetInnerHTML={{
        __html: `
            function handleCloseModal(type,supression){
                if(type==='addCard' && supression==='soft'){
                    const collection = document.getElementById("remind-addcard");
                    collection.click();
                }
            }
            function gmo_handle_submission(response){
                if(response?.screen === "gigya-add-card-screen"){
                    if (response.errorCode !== 0 && response.data && response.data.scene && response.data.scene.cardNumber && response.data.scene.cardNumber.length) {
                      const collection = document.getElementById("add-card-aftersubmit");
                      collection.click()
                    }
                }
            }
       `,
      }}
    />
  );
};
 
export default SceneScriptAddons;